# 🧾 PRD: Fitly Local – LocalStorage 기반 데일리 코디 추천 웹앱
**Document Type:** Reference Document for Cursor AI / Frontend Implementation  
**Version:** v1.0  
**Scope:** HTML + CSS + Vanilla JavaScript (No Backend)

---

## 📌 1. Overview
**Fitly Local** is a **client-side style recommendation web app** that runs entirely in the browser using **HTML, CSS, and JavaScript**.  
The app analyzes **date, location, occasion, and personal style**, combines it with **weather and contextual logic**,  
and recommends **three daily outfits**.  

All user data and recommendations are stored in **LocalStorage**, allowing persistence across sessions —  
no backend or database is required.

---

## 🎯 2. Goals
| Objective | Description |
|------------|--------------|
| ✅ **Offline-capable** | Runs without network or backend |
| ✅ **Persistent storage** | Saves user input & results via LocalStorage |
| ✅ **Rule-based outfit logic** | Generates 3 contextual looks based on weather, event, and style |
| ✅ **User-friendly UI** | Minimal, mobile-friendly interface |
| ✅ **Reusable front-end module** | Easy to extend or integrate with APIs later |

---

## 👥 3. Target Users
- 20~30s users who want fast daily outfit suggestions  
- Users who often plan outfits for **dates, work, trips, or casual hangouts**  
- Developers/designers needing a **lightweight fashion logic demo** (no server setup)

---

## ⚙️ 4. Core Features

| Feature | Description |
|----------|--------------|
| **1. Input Form** | Collects user data (date/time, location, occasion, personal style) |
| **2. LocalStorage Save** | Stores both input and generated recommendations locally |
| **3. Weather & Context Logic** | Uses rule-based logic to determine outfit types |
| **4. Outfit Display** | Renders 3 styled recommendation cards dynamically |
| **5. Data Restoration** | Automatically loads last used data on app launch |
| **6. Reset Function** | Clears LocalStorage to start fresh |
| **7. Optional Theme Mode** | Switch between dark/light mode (UI preference) |

---

## 🔁 5. User Flow

```
[1] Input user data
   ↓
[2] Click “Get Recommendations”
   ↓
[3] Generate outfits (Rule logic)
   ↓
[4] Save data & results to LocalStorage
   ↓
[5] Display 3 outfit cards
   ↓
[6] On next visit → load saved results automatically
```

---

## 🧠 6. Logic Overview (Rule-based Recommendation)

### Input Variables
```js
{
  date: "2025-11-02T10:00",
  location: "Seoul, Korea",
  event: "date",
  style: "minimal",
  weather: { temp: 16, rain: 20, wind: 2.5 }
}
```

### Basic Rules
```js
if (temp < 5) layers = ["패딩", "머플러", "니트"];
else if (temp < 15) layers = ["코트", "셔츠", "슬랙스"];
else if (temp < 22) layers = ["자켓", "롱슬리브", "데님"];
else layers = ["반팔", "가벼운 팬츠"];

if (rain > 40) layers.push("방수 아우터", "부츠");
if (event === "date") tone = "soft / neutral";
if (event === "formal") tone = "dark / clean";
```

### Output Example
```json
[
  {
    "title": "미니멀 데이트룩",
    "desc": "기온 16°C 맑음 · 셔츠 + 크림 슬랙스 + 스니커즈",
    "tags": ["셔츠", "슬랙스", "화이트톤"]
  },
  {
    "title": "스트릿 캐주얼룩",
    "desc": "자켓 + 와이드진 + 러너 스니커즈",
    "tags": ["자켓", "와이드진", "러너"]
  },
  {
    "title": "포멀 모던룩",
    "desc": "코트 + 블랙팬츠 + 로퍼",
    "tags": ["코트", "블랙", "단정"]
  }
]
```

---

## 💾 7. LocalStorage Structure

### Key: `fitly_user`
```json
{
  "date": "2025-11-02T10:00",
  "location": "서울 성수",
  "event": "date",
  "style": "minimal"
}
```

### Key: `fitly_results`
```json
[
  { "title": "미니멀 데이트룩", "desc": "셔츠 + 슬랙스", "tags": ["셔츠", "슬랙스"] },
  { "title": "스트릿 모임룩", "desc": "후디 + 데님", "tags": ["후디", "데님"] },
  { "title": "포멀 행사룩", "desc": "자켓 + 블랙팬츠", "tags": ["자켓", "블랙"] }
]
```

### Storage Operations
```js
// Save
localStorage.setItem('fitly_user', JSON.stringify(userData));
localStorage.setItem('fitly_results', JSON.stringify(recommendations));

// Load
const user = JSON.parse(localStorage.getItem('fitly_user'));
const results = JSON.parse(localStorage.getItem('fitly_results'));

// Clear
localStorage.clear();
```

---

## 🖥️ 8. UI Structure

```
HEADER: "Fitly Local"
 ├─ App logo & subtitle

MAIN SECTION
 ├─ Input card
 │   ├─ Date/Time input
 │   ├─ Location text input
 │   ├─ Occasion dropdown
 │   ├─ Style dropdown
 │   └─ [Get Recommendation] [Reset]
 └─ Result section
     ├─ Outfit Card #1
     ├─ Outfit Card #2
     └─ Outfit Card #3

FOOTER
 └─ LocalStorage status + copyright
```

### UI Notes
- Responsive grid layout (CSS Flex/Grid)
- Minimal dark theme by default  
- Card-based outfit presentation  
- Inline reset + restore notification when loading saved data

---

## 🧩 9. Tech Stack

| Layer | Tech |
|-------|------|
| **UI/UX** | HTML5 + CSS3 (responsive, grid-based) |
| **Logic** | Vanilla JavaScript (ES6+) |
| **Storage** | LocalStorage API |
| **Framework** | None |
| **Hosting** | GitHub Pages / Netlify / Vercel |
| **Optional** | Weather input (manual entry or mock API later) |

---

## 📊 10. MVP Success Metrics
| Metric | Target |
|--------|--------|
| LocalStorage persistence rate | ≥ 95% |
| Input → Recommendation conversion | ≥ 90% |
| Average time-on-page | ≥ 2 min |
| Reset function usage | ≤ 10% |
| User satisfaction (test group) | ≥ 4.3/5 |

---

## 🚀 11. Roadmap

| Phase | Focus |
|-------|--------|
| **Phase 1** | Build static version (input → result → local save) |
| **Phase 2** | Add restore logic on load + reset function |
| **Phase 3** | Add optional manual weather input |
| **Phase 4** | Add theme switch + “favorite outfit” save |
| **Phase 5** | Integrate with weather or product APIs (optional) |

---

## 💡 12. Differentiators
- 100% **backend-free**, all data saved locally  
- Works **offline**, lightweight, zero setup  
- **Persistent user memory** with LocalStorage  
- Clean and fast UI with contextual outfit generation

---

## ✅ 13. Deliverables
| File | Description |
|------|--------------|
| `index.html` | Main UI (input form + result area) |
| `style.css` | Responsive styling (cards, layout, theme) |
| `app.js` | Logic + LocalStorage management |
| (optional) `/assets/` | Icons, logo, placeholder images |

---

## 🧱 14. Example Directory Structure
```
fitly-local/
 ├─ index.html
 ├─ style.css
 ├─ app.js
 └─ assets/
```

---

## 🔒 15. Non-Functional Requirements
- No backend communication  
- No cookies or user tracking  
- Responsive layout (mobile-first)  
- Load time < 1.5s on local browser  

---

## 🧾 Summary
Fitly Local enables **contextual outfit recommendations** purely through front-end logic.  
It offers a clean, data-persistent UX using **LocalStorage**, ideal for offline demo, hackathon prototype, or lightweight PWA base.
