// ========================
// Fitly Local - App Logic
// ========================

// DOM Elements
const outfitForm = document.getElementById('outfitForm');
const resultsSection = document.getElementById('resultsSection');
const outfitsGrid = document.getElementById('outfitsGrid');
const submitBtn = document.getElementById('submitBtn');
const restoreNotification = document.getElementById('restoreNotification');
const storageStatus = document.getElementById('storageStatus');
const themeToggle = document.querySelector('.theme-toggle');
const historyList = document.getElementById('historyList');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    // Set default datetime to now
    const now = new Date();
    const datetimeInput = document.getElementById('datetime');
    const offset = now.getTimezoneOffset();
    const localDate = new Date(now.getTime() - (offset * 60 * 1000));
    datetimeInput.value = localDate.toISOString().slice(0, 16);

    // Check for saved data
    checkSavedData();

    // Setup theme
    setupTheme();

    // Setup LocalStorage status
    updateStorageStatus();

    // Load history
    loadHistory();
});

// ========================
// Tab Management
// ========================

function switchTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Remove active from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    const selectedTab = document.getElementById(tabName + 'Tab');
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Activate selected button
    const selectedBtn = document.querySelector(`[data-tab="${tabName}"]`);
    if (selectedBtn) {
        selectedBtn.classList.add('active');
    }
}

// ========================
// Theme Management
// ========================

function setupTheme() {
    const savedTheme = localStorage.getItem('fitly_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('fitly_theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const themeIcon = document.getElementById('themeIcon');
    themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
}

// ========================
// LocalStorage Management
// ========================

function checkSavedData() {
    const savedUser = localStorage.getItem('fitly_user');
    const savedResults = localStorage.getItem('fitly_results');
    
    if (savedUser && savedResults) {
        restoreNotification.style.display = 'flex';
    }
}

function loadSavedData() {
    try {
        const savedUser = JSON.parse(localStorage.getItem('fitly_user'));
        const savedResults = JSON.parse(localStorage.getItem('fitly_results'));

        // Restore form data
        document.getElementById('datetime').value = savedUser.datetime;
        document.getElementById('location').value = savedUser.location;
        document.getElementById('event').value = savedUser.event;
        document.getElementById('style').value = savedUser.style;

        // Display results
        displayOutfits(savedResults);
        resultsSection.style.display = 'block';
        
        // Dismiss notification
        dismissNotification();

        // Scroll to results
        setTimeout(() => {
            resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    } catch (error) {
        console.error('Error loading saved data:', error);
        alert('저장된 데이터를 불러오는데 실패했습니다.');
    }
}

function dismissNotification() {
    restoreNotification.style.display = 'none';
}

function resetData() {
    if (confirm('모든 데이터를 초기화하시겠습니까? (기록은 유지됩니다)')) {
        localStorage.removeItem('fitly_user');
        localStorage.removeItem('fitly_results');
        
        // Reset form
        outfitForm.reset();
        const now = new Date();
        const offset = now.getTimezoneOffset();
        const localDate = new Date(now.getTime() - (offset * 60 * 1000));
        document.getElementById('datetime').value = localDate.toISOString().slice(0, 16);

        // Hide results
        resultsSection.style.display = 'none';
        
        // Hide notification
        dismissNotification();

        alert('초기화가 완료되었습니다.');
    }
}

function updateStorageStatus() {
    if (typeof(Storage) !== "undefined") {
        storageStatus.style.display = 'inline-block';
    } else {
        storageStatus.style.display = 'none';
    }
}

// ========================
// Form Submission
// ========================

outfitForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
        datetime: document.getElementById('datetime').value,
        location: document.getElementById('location').value,
        event: document.getElementById('event').value,
        style: document.getElementById('style').value
    };

    // Show loading state
    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> 추천 중...';

    // Simulate delay for better UX
    setTimeout(() => {
        // Generate recommendations
        const recommendations = generateOutfits(formData);

        // Save to LocalStorage (current session)
        localStorage.setItem('fitly_user', JSON.stringify(formData));
        localStorage.setItem('fitly_results', JSON.stringify(recommendations));

        // Save to history
        saveToHistory(formData, recommendations);

        // Display results
        displayOutfits(recommendations);
        resultsSection.style.display = 'block';

        // Reset button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;

        // Scroll to results
        setTimeout(() => {
            resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);

        // Hide notification if it was showing
        dismissNotification();
    }, 800);
});

// ========================
// History Management
// ========================

function saveToHistory(formData, outfits) {
    const history = getHistory();
    
    const historyEntry = {
        id: Date.now(),
        date: formData.datetime,
        location: formData.location,
        event: formData.event,
        style: formData.style,
        outfits: outfits,
        createdAt: new Date().toISOString()
    };
    
    history.push(historyEntry);
    
    // Limit to last 50 entries
    if (history.length > 50) {
        history.splice(0, history.length - 50);
    }
    
    localStorage.setItem('fitly_history', JSON.stringify(history));
}

function getHistory() {
    const historyStr = localStorage.getItem('fitly_history');
    return historyStr ? JSON.parse(historyStr) : [];
}

function loadHistory() {
    const history = getHistory();
    const filteredHistory = getFilteredHistory(history);
    renderHistory(filteredHistory);
}

function getFilteredHistory(history) {
    const filterDate = document.getElementById('filterDate').value;
    const filterEvent = document.getElementById('filterEvent').value;
    
    return history.filter(entry => {
        if (filterDate && entry.date && !entry.date.startsWith(filterDate)) {
            return false;
        }
        if (filterEvent && entry.event !== filterEvent) {
            return false;
        }
        return true;
    });
}

function filterHistory() {
    const history = getHistory();
    const filteredHistory = getFilteredHistory(history);
    renderHistory(filteredHistory);
}

function resetFilters() {
    document.getElementById('filterDate').value = '';
    document.getElementById('filterEvent').value = '';
    loadHistory();
}

function renderHistory(history) {
    if (!historyList) return;
    
    historyList.innerHTML = '';
    
    if (history.length === 0) {
        historyList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <h3>기록이 없습니다</h3>
                <p>코디 추천을 받아보세요!</p>
            </div>
        `;
        return;
    }
    
    // Sort by date (newest first)
    const sortedHistory = [...history].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    sortedHistory.forEach(entry => {
        const entryElement = createHistoryEntry(entry);
        historyList.appendChild(entryElement);
    });
}

function createHistoryEntry(entry) {
    const div = document.createElement('div');
    div.className = 'history-entry';
    
    const dateObj = new Date(entry.date);
    const formattedDate = dateObj.toLocaleDateString('ko-KR', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const eventNames = {
        'date': '데이트',
        'hangout': '친구 모임',
        'work': '업무/출근',
        'travel': '여행',
        'formal': '정장/행사'
    };
    
    const styleNames = {
        'minimal': '미니멀',
        'casual': '캐주얼',
        'street': '스트릿',
        'formal': '포멀',
        'romantic': '로맨틱'
    };
    
    const outfitsHTML = entry.outfits.map(outfit => {
        const tagsHTML = outfit.tags.map(tag => 
            `<span class="tag">${tag}</span>`
        ).join('');
        
        return `
            <div class="history-outfit-card">
                <div class="history-outfit-title">${outfit.title}</div>
                <div class="history-outfit-desc">${outfit.desc}</div>
                <div class="history-outfit-tags">${tagsHTML}</div>
            </div>
        `;
    }).join('');
    
    div.innerHTML = `
        <div class="history-entry-header">
            <div>
                <div class="history-entry-date">${formattedDate}</div>
                <div class="history-entry-meta">
                    <span>📍 ${entry.location}</span>
                    <span>🎯 ${eventNames[entry.event] || entry.event}</span>
                    <span>💎 ${styleNames[entry.style] || entry.style}</span>
                </div>
            </div>
            <button class="btn-delete-entry" onclick="deleteHistoryEntry(${entry.id})" title="삭제">🗑️</button>
        </div>
        <div class="history-entry-outfits">
            ${outfitsHTML}
        </div>
    `;
    
    return div;
}

function deleteHistoryEntry(entryId) {
    if (!confirm('이 기록을 삭제하시겠습니까?')) {
        return;
    }
    
    const history = getHistory();
    const filteredHistory = history.filter(entry => entry.id !== entryId);
    localStorage.setItem('fitly_history', JSON.stringify(filteredHistory));
    
    loadHistory();
}

function clearHistory() {
    if (!confirm('모든 기록을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
        return;
    }
    
    localStorage.removeItem('fitly_history');
    loadHistory();
    alert('모든 기록이 삭제되었습니다.');
}

// ========================
// Outfit Generation Logic
// ========================

function generateOutfits(userInput) {
    const { datetime, location, event, style } = userInput;
    
    // Extract date/time info
    const date = new Date(datetime);
    const month = date.getMonth() + 1;
    
    // Mock weather data (based on season)
    const weather = generateMockWeather(month);
    
    // Generate 3 different outfit recommendations
    const outfits = [];
    
    for (let i = 0; i < 3; i++) {
        const outfit = generateSingleOutfit({
            style,
            event,
            weather,
            variant: i,
            id: Date.now() + i
        });
        outfits.push(outfit);
    }
    
    return outfits;
}

function generateMockWeather(month) {
    // Simple season-based mock weather
    if (month >= 3 && month <= 5) {
        // Spring
        return { temp: 15, rain: 30, wind: 2 };
    } else if (month >= 6 && month <= 8) {
        // Summer
        return { temp: 28, rain: 50, wind: 3 };
    } else if (month >= 9 && month <= 11) {
        // Autumn
        return { temp: 18, rain: 25, wind: 2.5 };
    } else {
        // Winter
        return { temp: 3, rain: 15, wind: 4 };
    }
}

function generateSingleOutfit({ style, event, weather, variant, id }) {
    // Base layers based on temperature
    let layers = [];
    
    if (weather.temp < 5) {
        layers = ["패딩", "니트", "기모 팬츠"];
    } else if (weather.temp < 15) {
        layers = ["코트", "셔츠", "슬랙스"];
    } else if (weather.temp < 22) {
        layers = ["자켓", "롱슬리브", "데님"];
    } else {
        layers = ["반팔", "가벼운 팬츠"];
    }

    // Adjust for rain
    if (weather.rain > 40) {
        layers.push("방수 아우터", "부츠");
    }

    // Event-based adjustments
    let tone = "";
    if (event === "date") {
        tone = "soft / neutral";
        layers = layers.map(layer => {
            if (layer.includes("팬츠")) return "크림 슬랙스";
            if (layer.includes("셔츠")) return "화이트 셔츠";
            return layer;
        });
    } else if (event === "work" || event === "formal") {
        tone = "dark / clean";
        layers = layers.map(layer => {
            if (layer.includes("팬츠")) return "블랙 팬츠";
            return layer;
        });
    } else if (event === "travel") {
        layers = ["후디", "데님", "스니커즈"];
    }

    // Style-based adjustments
    let styleModifier = "";
    if (style === "minimal") {
        styleModifier = "미니멀 ";
        layers = layers.filter(layer => !layer.includes("데님") || layer.includes("블랙"));
    } else if (style === "street") {
        styleModifier = "스트릿 ";
    } else if (style === "romantic") {
        styleModifier = "로맨틱 ";
        tone = "pastel / feminine";
    }

    // Generate outfit details
    const outfitNames = [
        `${styleModifier}데이트룩`,
        `${styleModifier}캐주얼룩`,
        `${styleModifier}모던룩`
    ];

    const title = outfitNames[variant % outfitNames.length];
    
    const desc = formatDescription(weather, layers.slice(0, 3));
    const tags = layers.slice(0, 3).concat([tone].filter(Boolean));

    return {
        id: id,
        title,
        desc,
        tags,
        weather: `${weather.temp}°C`,
        isFavorite: false
    };
}

function formatDescription(weather, mainLayers) {
    let desc = `기온 ${weather.temp}°C`;
    
    if (weather.rain > 40) {
        desc += " · 우천";
    } else if (weather.rain > 20) {
        desc += " · 약간의 비";
    } else {
        desc += " · 맑음";
    }
    
    desc += ` · ${mainLayers.join(" + ")}`;
    
    return desc;
}

// ========================
// Display Functions
// ========================

function displayOutfits(outfits) {
    outfitsGrid.innerHTML = '';
    
    if (!outfits || outfits.length === 0) {
        outfitsGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="empty-state-icon">😔</div>
                <h3>코디를 찾을 수 없습니다</h3>
                <p>다른 조건으로 시도해보세요</p>
            </div>
        `;
        return;
    }
    
    outfits.forEach((outfit, index) => {
        const outfitCard = createOutfitCard(outfit, index);
        outfitsGrid.appendChild(outfitCard);
    });
}

function createOutfitCard(outfit, index) {
    const card = document.createElement('div');
    card.className = 'outfit-card';
    
    const tagsHTML = outfit.tags.map(tag => 
        `<span class="tag">${tag}</span>`
    ).join('');
    
    const isFavorite = outfit.isFavorite || false;
    const heartClass = isFavorite ? 'active' : '';
    
    card.innerHTML = `
        <div class="outfit-header">
            <button class="heart-btn ${heartClass}" onclick="toggleFavorite(${outfit.id})">
                ${isFavorite ? '❤️' : '🤍'}
            </button>
            <h3>${outfit.title}</h3>
            <div class="outfit-temp">🌡️ ${outfit.weather}</div>
        </div>
        <div class="outfit-body">
            <p class="outfit-desc">${outfit.desc}</p>
            <div class="outfit-tags">
                ${tagsHTML}
            </div>
        </div>
    `;
    
    return card;
}

// ========================
// Favorite Management
// ========================

function toggleFavorite(outfitId) {
    const favorites = getFavorites();
    const index = favorites.indexOf(outfitId);
    
    let isFavorite;
    if (index > -1) {
        // Remove from favorites
        favorites.splice(index, 1);
        isFavorite = false;
    } else {
        // Add to favorites
        favorites.push(outfitId);
        isFavorite = true;
    }
    
    localStorage.setItem('fitly_favorites', JSON.stringify(favorites));
    
    // Update UI
    updateFavoriteButton(outfitId, isFavorite);
    
    // Update current recommendations
    const currentResults = JSON.parse(localStorage.getItem('fitly_results') || '[]');
    currentResults.forEach(outfit => {
        if (outfit.id === outfitId) {
            outfit.isFavorite = isFavorite;
        }
    });
    localStorage.setItem('fitly_results', JSON.stringify(currentResults));
}

function getFavorites() {
    const favoritesStr = localStorage.getItem('fitly_favorites');
    return favoritesStr ? JSON.parse(favoritesStr) : [];
}

function updateFavoriteButton(outfitId, isFavorite) {
    const heartBtn = document.querySelector(`[onclick="toggleFavorite(${outfitId})"]`);
    if (heartBtn) {
        heartBtn.textContent = isFavorite ? '❤️' : '🤍';
        if (isFavorite) {
            heartBtn.classList.add('active');
        } else {
            heartBtn.classList.remove('active');
        }
    }
}

// Initialize favorites from storage when rendering outfits
function initializeFavorites() {
    const favorites = getFavorites();
    const currentResults = JSON.parse(localStorage.getItem('fitly_results') || '[]');
    
    currentResults.forEach(outfit => {
        if (favorites.includes(outfit.id)) {
            outfit.isFavorite = true;
        }
    });
    
    if (currentResults.length > 0) {
        localStorage.setItem('fitly_results', JSON.stringify(currentResults));
    }
}

// Call when displaying outfits
const originalDisplayOutfits = displayOutfits;
displayOutfits = function(outfits) {
    originalDisplayOutfits(outfits);
    setTimeout(() => {
        // Update heart buttons based on favorites
        const favorites = getFavorites();
        outfits.forEach(outfit => {
            if (favorites.includes(outfit.id)) {
                updateFavoriteButton(outfit.id, true);
            }
        });
    }, 100);
};

// ========================
// Export Functions (for potential external use)
// ========================

window.FitlyLocal = {
    loadSavedData,
    resetData,
    toggleTheme,
    generateOutfits,
    displayOutfits,
    switchTab,
    toggleFavorite,
    filterHistory,
    resetFilters,
    deleteHistoryEntry,
    clearHistory
};
