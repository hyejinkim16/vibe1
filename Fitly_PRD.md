# 🧾 PRD: Fitly – AI Outfit Recommendation Web App

## 📌 1. Overview
**Fitly** is an AI-powered web application that recommends **daily outfits** based on user-input factors such as **date, location, event type, and personal style.**
It integrates **real-time weather data** and a **fashion item database** to generate **three outfit suggestions**, each with purchasable items linked to partner stores.

---

## 🎯 2. Goals
- Provide **context-aware outfit recommendations** (weather + location + event).
- Suggest **shoppable items** tied to each outfit via affiliate links.
- Offer **explainable AI styling tips** to enhance trust and engagement.
- Improve decision efficiency for users (“What should I wear today?”).

---

## 👥 3. Target Users
| Segment | Description |
|----------|-------------|
| **Primary** | 20–30s users preparing for daily outings, dates, or events |
| **Pain Point** | Difficulty deciding outfits considering temperature, weather, and mood |
| **Goal** | Get practical, personalized outfit inspiration & shop directly |

---

## ⚙️ 4. Core Features

### 4.1 User Input Module
- **Inputs**
  - Date & Time (Calendar picker)
  - Location (Google Maps Autocomplete)
  - Occasion/Event Type (e.g., Date, Work, Travel, Hangout)
  - Personal Style (Casual, Minimal, Street, Formal, Romantic, etc.)
- **Action:** “Get Outfit Recommendations” → triggers recommendation engine.

---

### 4.2 Weather Data Integration
- **API:** OpenWeatherMap or WeatherAPI
- **Fetched Parameters:**
  - Temperature (T)
  - Feels Like (T_feel)
  - Humidity (H)
  - Wind Speed (W)
  - Precipitation Probability (Rain%)
- **Usage Example:**
  ```python
  if temp < 5:
      outerwear = ["puffer", "coat"]
  elif rain_prob > 40:
      footwear = ["boots", "waterproof sneakers"]
  ```

---

### 4.3 Outfit Recommendation Engine
- **Inputs:** {date, location, event, style, weather data}
- **Process:**
  1. **Rule-Based Filtering**
     - Narrow down outfit categories based on weather thresholds.
  2. **Contextual Matching**
     - Match items tagged with `event`, `style`, `season` using TF-IDF or cosine similarity.
  3. **AI Refinement (optional future)**
     - Use CLIP (OpenAI) or Stable Diffusion embeddings for outfit-image similarity scoring.
- **Outputs:**
  - 3 Outfits  
    - Each includes:  
      - Image (AI-generated or DB-sourced)  
      - Outfit summary (style, vibe, temperature fit)  
      - Styling comment  
      - Linked shoppable items

---

### 4.4 Item Recommendation + Commerce Integration
- **Function:** Suggest purchasable items corresponding to each outfit element.
- **Data Sources:**
  - Affiliate APIs (Musinsa, 29cm, W Concept, Zigzag)
  - Internal product catalog (optional future expansion)
- **Logic:**
  ```python
  match_score = color_similarity * 0.4 + style_tag_overlap * 0.3 + price_range_match * 0.3
  ```
- **Output:**
  - List of recommended products with:
    - Thumbnail
    - Brand & Price
    - “Shop Now” → External affiliate link

---

### 4.5 Personalization (Future Phase)
- Track user “likes” and “saves” to refine recommendations.
- Collaborative filtering or embedding-based re-ranking.
- Personalized feed in “My Closet” section.

---

### 4.6 Save / Share / Export
- Users can:
  - Save favorite outfits (“My Closet”)
  - Share to Instagram / KakaoTalk
  - Export as image or link

---

## 🗂️ 5. Information Architecture (IA)

```
Home  
 ├─ Input Form  
 ├─ Outfit Results  
 │    ├─ Outfit #1  
 │    ├─ Outfit #2  
 │    └─ Outfit #3  
 │         └─ Linked Items → Affiliate Pages  
 ├─ Favorites  
 ├─ My Closet (Saved + Personalized Feed)  
 └─ Settings / Account
```

---

## 🧠 6. Data Models

### 6.1 User Data
```json
{
  "user_id": "uuid",
  "gender": "string",
  "style_preference": ["casual", "minimal"],
  "saved_outfits": ["outfit_id1", "outfit_id2"]
}
```

### 6.2 Outfit Data
```json
{
  "outfit_id": "uuid",
  "tags": ["date", "street", "autumn"],
  "temperature_range": [10, 20],
  "image_url": "https://...",
  "items": ["item_id1", "item_id2"]
}
```

### 6.3 Item Data
```json
{
  "item_id": "uuid",
  "name": "Oversized Coat",
  "brand": "Musinsa Standard",
  "price": 99000,
  "color": "beige",
  "fit": "loose",
  "affiliate_link": "https://store.com/product/123",
  "tags": ["coat", "outerwear", "winter"]
}
```

---

## 🧩 7. Tech Stack

| Layer | Tech |
|-------|------|
| **Frontend** | React (Next.js) + TailwindCSS |
| **Backend** | Node.js (Express) + Python Flask (AI/ML) |
| **Database** | MongoDB (user/outfit data) + PostgreSQL (product data) |
| **APIs** | OpenWeatherMap, Google Maps, Affiliate APIs |
| **AI Models** | CLIP (OpenAI), FastText, scikit-learn |
| **Hosting** | Vercel (frontend), AWS EC2/S3 (backend & assets) |
| **Analytics** | Google Analytics, Mixpanel |

---

## 🧪 8. MVP Flow

1. **User Input** → date, location, event, style  
2. **Weather Fetch** → OpenWeatherMap API  
3. **Outfit Generation** → rule-based + tag matching  
4. **Display 3 Outfits** → image + style summary + reason  
5. **Item Links** → affiliate products fetched & displayed  
6. **Save or Share** → store user interaction data  

---

## 🚀 9. Roadmap

| Phase | Features |
|--------|-----------|
| **Phase 1 (MVP)** | Rule-based outfit generator + affiliate linking |
| **Phase 2** | ML-based personalization & similarity ranking |
| **Phase 3** | Virtual try-on (AR) + outfit feedback loop |
| **Phase 4** | Creator/brand partnerships + curated commerce expansion |

---

## 📊 10. KPIs
| Metric | Target |
|--------|--------|
| CTR (Outfit → Product click) | ≥ 25% |
| 7-day retention | ≥ 30% |
| Purchase conversion (affiliate) | ≥ 5% |
| Average satisfaction | ≥ 4.3 / 5 |

---

## 💡 11. Differentiators
- Combines **context (weather + event)** with **personal style** → not just generic outfit picks.
- Direct **commerce integration** for monetization.
- **Explainable styling**: users know *why* the AI recommended an outfit.
- Scalable to fashion creators and affiliate partners.

---

## 🧱 12. Future Enhancements
- CLIP embedding search for similar outfit discovery.
- Integration with Pinterest or Instagram feeds for inspiration scraping.
- Auto-generated outfit captions for SNS sharing.
- AI chatbot stylist for real-time Q&A.

---

### ✅ Document Type
**Reference Document for Developers & Designers** (Cursor AI use case)
This PRD defines the **functional scope, data model, and architectural foundation** for the first release of Fitly.
