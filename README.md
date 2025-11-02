# ✨ My Vibe Coordinator

Fitly PRD를 기반으로 만든 AI 코디 추천 웹 애플리케이션입니다.

## 📋 개요

이 프로젝트는 **두 가지 버전**의 코디 추천 시스템을 포함합니다:
1. **My Vibe Coordinator** - Flask 기반 풀스택 애플리케이션 (날씨 API 연동)
2. **Fitly Local** - LocalStorage 기반 순수 프론트엔드 애플리케이션 (백엔드 불필요)

---

## 🆕 Fitly Local 버전 (신규 추가!)

**위치:** `fitly-local/` 폴더

백엔드 서버 없이 브라우저에서 완전히 동작하는 LocalStorage 기반 코디 추천 웹앱입니다.

### 빠른 시작
```bash
cd fitly-local
python3 -m http.server 8001
# 브라우저에서 http://localhost:8001 접속
```

### 주요 특징
- ✅ 100% 오프라인 지원 (백엔드 불필요)
- ✅ LocalStorage를 통한 데이터 영구 저장
- ✅ 다크/라이트 테마 지원
- ✅ 반응형 모바일 친화적 UI
- ✅ 사용자 입력 기반 룰 기반 코디 추천

자세한 내용은 [`fitly-local/README.md`](fitly-local/README.md)를 참고하세요.

---

## 📱 My Vibe Coordinator (Flask 버전)

My Vibe Coordinator는 날씨, 위치, 행사 유형, 개인 스타일을 분석하여 맞춤형 코디를 추천하는 AI 웹 앱입니다. 실시간 날씨 데이터를 통합하고 3가지 다른 스타일의 코디를 제안합니다.

## 🎯 주요 기능

### ✨ Core Features
- **날씨 기반 추천**: OpenWeatherMap API를 활용한 실시간 날씨 분석
- **맞춤형 코디**: 사용자의 행사 유형과 개인 스타일을 고려
- **3가지 코디 제안**: 다양한 상황에 맞는 다양한 옵션 제공
- **제품 링크**: 각 코디 아이템에 대한 구매 링크 제공
- **스타일링 팁**: AI가 제안하는 스타일링 가이드

### 🎨 사용자 입력
- 📍 위치 (도시 이름)
- 🎯 행사 유형 (데이트, 업무, 여행, 일상)
- 💎 개인 스타일 (캐주얼, 미니멀, 스트릿, 포멀, 로맨틱)
- 📅 날짜 & 시간

### 🌤️ 날씨 분석
- 온도 및 체감온도
- 강수확률
- 습도 및 풍속
- 날씨 조건

### 👔 코디 추천 로직
1. **룰 기반 필터링**: 날씨 조건에 따른 의류 카테고리 선정
2. **컨텍스트 매칭**: 행사 유형과 스타일 태그 매칭
3. **제품 추천**: 색상, 스타일, 가격대 고려

## 🛠️ 기술 스택

### Backend
- **Python 3.11+**
- **Flask**: 웹 프레임워크
- **Requests**: HTTP 라이브러리

### Frontend
- **HTML5** + **CSS3** + **Vanilla JavaScript**
- **Responsive Design**: 모바일 친화적
- **Modern UI**: 그라디언트와 부드러운 애니메이션

### APIs
- **OpenWeatherMap**: 날씨 데이터
- **Mock Product Data**: 제품 데이터베이스 (MVP)

## 📁 프로젝트 구조

```
open.ai.test/
├── app.py                 # Flask 애플리케이션
├── requirements.txt       # Python 패키지 의존성
├── README.md             # 프로젝트 문서
├── templates/
│   └── index.html        # Flask 버전 HTML 템플릿
├── static/
│   ├── css/
│   │   └── style.css     # Flask 버전 스타일시트
│   └── js/
│       └── main.js       # Flask 버전 JavaScript
└── fitly-local/          # LocalStorage 버전 (신규!)
    ├── index.html        # 순수 HTML
    ├── style.css         # 스타일시트
    ├── app.js           # JavaScript 로직
    └── README.md         # Fitly Local 문서
```

## 🚀 설치 및 실행

### 1. 가상환경 설정
```bash
python -m venv venv
source venv/bin/activate  # macOS/Linux
# venv\Scripts\activate   # Windows
```

### 2. 패키지 설치
```bash
pip install -r requirements.txt
```

### 3. 환경 변수 설정 (선택사항)
```bash
export WEATHER_API_KEY="your-openweathermap-api-key"
```

> **Note**: API 키가 없어도 Mock 데이터로 테스트 가능합니다.

### 4. 애플리케이션 실행
```bash
python app.py
```

### 5. 브라우저에서 접속
```
http://localhost:5000
```

## 📊 데이터 모델

### Outfit (코디)
```json
{
  "name": "캐주얼 데이트",
  "description": "선선한 날씨에 완벽한 코디. 편안하고 캐주얼한 느낌...",
  "styling_tip": "💙 편안한 핏과 부드러운 소재로 데일리룩을 완성",
  "items": {
    "outerwear": { ... },
    "tops": { ... },
    "bottoms": { ... },
    "shoes": { ... }
  }
}
```

### Product (제품)
```json
{
  "name": "롱 패딩 코트",
  "brand": "Musinsa Standard",
  "price": 189000,
  "color": "black",
  "image": "https://...",
  "link": "https://example.com/product"
}
```

## 🎨 UI/UX 특징

- **그라디언트 헤더**: 눈에 띄는 브랜드 아이덴티티
- **카드 기반 레이아웃**: 깔끔하고 모던한 디자인
- **호버 효과**: 인터랙티브한 사용자 경험
- **반응형 디자인**: 모든 디바이스에서 완벽한 디스플레이
- **부드러운 애니메이션**: 페이드인 및 스크롤 효과

## 🔮 향후 개선 사항

- [ ] 실제 제품 API 연동 (Musinsa, 29cm, W Concept 등)
- [ ] 사용자 계정 및 저장 기능
- [ ] CLIP 기반 이미지 유사도 분석
- [ ] 협업 필터링을 통한 개인화
- [ ] SNS 공유 기능
- [ ] AR 가상 체험
- [ ] AI 채팅 스타일리스트

## 📄 라이선스

MIT License

## 👨‍💻 개발자

Made with ❤️ using Cursor AI

---

**Note**: 이 프로젝트는 Fitly PRD 문서를 기반으로 한 MVP(Minimum Viable Product) 버전입니다.

