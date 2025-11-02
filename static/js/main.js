// DOM Elements
const outfitForm = document.getElementById('outfitForm');
const inputSection = document.getElementById('inputSection');
const weatherSection = document.getElementById('weatherSection');
const resultsSection = document.getElementById('resultsSection');
const outfitsGrid = document.getElementById('outfitsGrid');
const submitBtn = document.getElementById('submitBtn');

// Set default datetime to now
document.getElementById('dateTime').value = new Date().toISOString().slice(0, 16);

// Form submission
outfitForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        location: document.getElementById('location').value,
        event: document.getElementById('event').value,
        style: document.getElementById('style').value,
        date_time: document.getElementById('dateTime').value
    };
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').style.display = 'none';
    submitBtn.querySelector('.btn-loading').style.display = 'inline';
    
    try {
        // Call API to get outfit recommendations
        const response = await fetch('/api/get-outfits', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Show weather info if available
            if (data.weather_info) {
                displayWeatherInfo(data.weather_info);
            }
            
            // Display outfits
            displayOutfits(data.outfits);
            
            // Scroll to results
            resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            throw new Error(data.error || 'Failed to get outfit recommendations');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('코디 추천을 불러오는데 실패했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
        // Reset loading state
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn-text').style.display = 'inline';
        submitBtn.querySelector('.btn-loading').style.display = 'none';
    }
});

// Display weather information
function displayWeatherInfo(weather) {
    document.getElementById('weatherCity').textContent = weather.city || '서울';
    document.getElementById('weatherDesc').textContent = weather.weather_description || '맑음';
    document.getElementById('weatherTemp').textContent = `${Math.round(weather.temperature)}°C`;
    document.getElementById('weatherFeels').textContent = `${Math.round(weather.feels_like)}°C`;
    
    const rainText = document.getElementById('weatherRain');
    if (weather.rain_probability > 0) {
        rainText.innerHTML = `☔ 강수확률: <strong>${Math.round(weather.rain_probability * 10)}%</strong>`;
        rainText.style.display = 'inline';
    } else {
        rainText.style.display = 'none';
    }
    
    // Update weather icon based on condition
    const weatherIcon = document.querySelector('.weather-icon');
    if (weather.weather_main) {
        weatherIcon.textContent = getWeatherIcon(weather.weather_main);
    }
    
    weatherSection.style.display = 'block';
}

// Get weather icon emoji
function getWeatherIcon(condition) {
    const icons = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Drizzle': '🌦️',
        'Thunderstorm': '⛈️',
        'Snow': '❄️',
        'Mist': '🌫️',
        'Fog': '🌫️'
    };
    return icons[condition] || '🌤️';
}

// Display outfit recommendations
function displayOutfits(outfits) {
    outfitsGrid.innerHTML = '';
    
    if (!outfits || outfits.length === 0) {
        outfitsGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">😔</div>
                <h3>코디를 찾을 수 없습니다</h3>
                <p>다른 조건으로 시도해보세요</p>
            </div>
        `;
        resultsSection.style.display = 'block';
        return;
    }
    
    outfits.forEach((outfit, index) => {
        const outfitCard = createOutfitCard(outfit, index);
        outfitsGrid.appendChild(outfitCard);
    });
    
    resultsSection.style.display = 'block';
}

// Create outfit card element
function createOutfitCard(outfit, index) {
    const card = document.createElement('div');
    card.className = 'outfit-card';
    
    const items = outfit.items || {};
    const itemsList = Object.entries(items)
        .map(([category, item]) => {
            if (!item || !item.name) return '';
            
            const categoryNames = {
                'outerwear': '아우터',
                'tops': '상의',
                'bottoms': '하의',
                'shoes': '신발'
            };
            
            return `
                <div class="item" data-category="${category}">
                    <div class="item-image">
                        <img src="${item.image || 'https://via.placeholder.com/50'}" 
                             alt="${item.name}" 
                             onerror="this.src='https://via.placeholder.com/50'">
                    </div>
                    <div class="item-info">
                        <div class="item-name">${item.name}</div>
                        <div class="item-brand">${item.brand || ''}</div>
                    </div>
                    <div class="item-price">${formatPrice(item.price)}</div>
                    <a href="${item.link || '#'}" target="_blank" class="btn-shop" 
                       onclick="trackClick('${outfit.name}', '${item.name}')">
                        구매
                    </a>
                </div>
            `;
        })
        .filter(item => item !== '')
        .join('');
    
    card.innerHTML = `
        <div class="outfit-image" style="background: linear-gradient(135deg, ${getGradientColor(index)});">
            <div style="text-align: center; color: white;">
                <div style="font-size: 3rem;">${getOutfitEmoji(index)}</div>
                <div>${outfit.name || '코디 #' + (index + 1)}</div>
            </div>
        </div>
        <div class="outfit-content">
            <h3 class="outfit-name">${outfit.name || '추천 코디 ' + (index + 1)}</h3>
            <p class="outfit-description">${outfit.description || '스타일리시한 코디입니다.'}</p>
            ${outfit.styling_tip ? `<div class="outfit-tip">${outfit.styling_tip}</div>` : ''}
            ${itemsList ? `
                <div class="outfit-items">
                    <h4>추천 아이템</h4>
                    <div class="item-list">${itemsList}</div>
                </div>
            ` : ''}
        </div>
    `;
    
    return card;
}

// Get gradient color based on index
function getGradientColor(index) {
    const colors = [
        '#667eea 0%, #764ba2 100%',
        '#f093fb 0%, #f5576c 100%',
        '#4facfe 0%, #00f2fe 100%',
        '#43e97b 0%, #38f9d7 100%',
        '#fa709a 0%, #fee140 100%'
    ];
    return colors[index % colors.length];
}

// Get outfit emoji based on index
function getOutfitEmoji(index) {
    const emojis = ['👔', '👗', '👕', '🎩', '👠', '👟'];
    return emojis[index % emojis.length];
}

// Format price
function formatPrice(price) {
    if (!price) return '가격 정보 없음';
    return new Intl.NumberFormat('ko-KR', {
        style: 'currency',
        currency: 'KRW'
    }).format(price);
}

// Track click for analytics (placeholder)
function trackClick(outfitName, itemName) {
    console.log('Clicked:', outfitName, '-', itemName);
    // Here you would typically send analytics data
    // Example: gtag('event', 'click', { outfit: outfitName, item: itemName });
}

// Smooth scroll on initial load
window.addEventListener('load', () => {
    // Any initialization code can go here
});

// Add some nice animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe outfit cards when they're added
const observeOutfits = () => {
    document.querySelectorAll('.outfit-card').forEach(card => {
        observer.observe(card);
    });
};

// Update observer when outfits are displayed
const originalDisplayOutfits = displayOutfits;
displayOutfits = function(outfits) {
    originalDisplayOutfits(outfits);
    setTimeout(observeOutfits, 100);
};

// Copy observation to weather section too
const originalDisplayWeather = displayWeatherInfo;
displayWeatherInfo = function(weather) {
    originalDisplayWeather(weather);
    setTimeout(() => {
        const weatherCard = document.querySelector('.weather-card');
        if (weatherCard) observer.observe(weatherCard);
    }, 100);
};

