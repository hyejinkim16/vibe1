# 🧾 Fitly Local - LocalStorage 기반 데일리 코디 추천 웹앱

**Version:** v1.1.0  
**Tech Stack:** HTML + CSS + Vanilla JavaScript (No Backend)  
**Description:** 백엔드 없이 브라우저에서 완전히 동작하는 코디 추천 웹 애플리케이션

---

## 📌 개요

**Fitly Local**은 날짜, 위치, 행사 유형, 개인 스타일을 분석하여 **3가지 데일리 코디**를 추천하는 **프론트엔드 전용** 웹앱입니다.

모든 사용자 데이터와 추천 결과는 **LocalStorage**에 저장되어 세션 간 지속되며, 별도의 백엔드나 데이터베이스가 필요하지 않습니다.

---

## ✨ 주요 특징

- ✅ **100% 오프라인 지원** - 네트워크나 백엔드 없이 동작
- ✅ **영구 저장소** - LocalStorage를 통한 데이터 지속성
- ✅ **룰 기반 추천** - 날씨, 행사, 스타일을 고려한 코디 로직
- ✅ **즐겨찾기 기능** - ❤️ 하트 버튼으로 마음에 드는 코디 저장
- ✅ **코디 기록** - 모든 추천 내역을 날짜별로 자동 저장
- ✅ **필터링** - 날짜, 행사 유형별 기록 조회
- ✅ **사용자 친화적 UI** - 미니멀하고 모바일 친화적인 인터페이스
- ✅ **다크/라이트 테마** - 선택 가능한 테마 모드
- ✅ **재사용 가능한 프론트엔드 모듈** - 향후 API 통합 용이

---

## 🎯 타겟 사용자

- 20~30대 코디 계획이 필요한 사용자
- **데이트, 업무, 여행, 일상 모임** 등의 상황별 코디가 필요한 사용자
- 서버 설정 없이 가볍게 사용할 수 있는 로컬 프로토타입이 필요한 개발자/디자이너

---

## ⚙️ 핵심 기능

| 기능 | 설명 |
|------|------|
| **1. 입력 폼** | 날짜/시간, 위치, 행사, 개인 스타일 수집 |
| **2. LocalStorage 저장** | 입력 데이터와 추천 결과를 로컬에 저장 |
| **3. 날씨 & 컨텍스트 로직** | 룰 기반 로직으로 코디 유형 결정 |
| **4. 코디 표시** | 3가지 스타일의 추천 카드 동적 렌더링 |
| **5. 즐겨찾기** | ❤️ 하트 버튼으로 코디 저장/삭제 |
| **6. 코디 기록** | 모든 추천을 날짜별로 자동 저장 |
| **7. 필터링** | 날짜/행사 유형별 기록 조회 |
| **8. 데이터 복원** | 앱 시작 시 마지막 사용 데이터 자동 로드 |
| **9. 초기화 기능** | LocalStorage 클리어 |
| **10. 테마 전환** | 다크/라이트 모드 전환 |

---

## 🔁 사용자 플로우

```
[1] 사용자 데이터 입력
   ↓
[2] "코디 추천 받기" 클릭
   ↓
[3] 룰 기반 코디 생성
   ↓
[4] LocalStorage에 데이터 저장
   ↓
[5] 3가지 코디 카드 표시
   ↓
[6] 다음 방문 시 → 저장된 결과 자동 로드
```

---

## 🧠 로직 개요 (룰 기반 추천)

### 입력 변수
```js
{
  datetime: "2025-11-02T10:00",
  location: "서울 성수",
  event: "date",
  style: "minimal"
}
```

### 기본 룰
```js
if (temp < 5) layers = ["패딩", "니트", "기모 팬츠"];
else if (temp < 15) layers = ["코트", "셔츠", "슬랙스"];
else if (temp < 22) layers = ["자켓", "롱슬리브", "데님"];
else layers = ["반팔", "가벼운 팬츠"];

if (rain > 40) layers.push("방수 아우터", "부츠");
if (event === "date") tone = "soft / neutral";
if (event === "formal") tone = "dark / clean";
```

### 출력 예시
```json
[
  {
    "title": "미니멀 데이트룩",
    "desc": "기온 16°C 맑음 · 셔츠 + 크림 슬랙스 + 스니커즈",
    "tags": ["셔츠", "크림 슬랙스", "soft / neutral"]
  },
  {
    "title": "미니멀 캐주얼룩",
    "desc": "자켓 + 와이드진 + 러너 스니커즈",
    "tags": ["자켓", "와이드진", "러너"]
  },
  {
    "title": "미니멀 모던룩",
    "desc": "코트 + 블랙팬츠 + 로퍼",
    "tags": ["코트", "블랙", "단정"]
  }
]
```

---

## 💾 LocalStorage 구조

### Key: `fitly_user`
```json
{
  "datetime": "2025-11-02T10:00",
  "location": "서울 성수",
  "event": "date",
  "style": "minimal"
}
```

### Key: `fitly_results`
```json
[
  {
    "id": 1730529600000,
    "title": "미니멀 데이트룩",
    "desc": "셔츠 + 슬랙스",
    "tags": ["셔츠", "슬랙스", "soft / neutral"],
    "weather": "16°C",
    "isFavorite": false
  }
]
```

### Key: `fitly_history` (신규)
```json
[
  {
    "id": 1730529600000,
    "date": "2025-11-02T10:00",
    "location": "서울 성수",
    "event": "date",
    "style": "minimal",
    "outfits": [...],
    "createdAt": "2025-11-02T10:00:00.000Z"
  }
]
```

### Key: `fitly_favorites` (신규)
```json
[1730529600000, 1730529600001, 1730529600002]
```

### Storage 작업
```js
// 저장
localStorage.setItem('fitly_user', JSON.stringify(userData));
localStorage.setItem('fitly_results', JSON.stringify(recommendations));
localStorage.setItem('fitly_history', JSON.stringify(history));
localStorage.setItem('fitly_favorites', JSON.stringify(favorites));

// 로드
const user = JSON.parse(localStorage.getItem('fitly_user'));
const results = JSON.parse(localStorage.getItem('fitly_results'));
const history = JSON.parse(localStorage.getItem('fitly_history'));
const favorites = JSON.parse(localStorage.getItem('fitly_favorites'));

// 클리어
localStorage.removeItem('fitly_user');
localStorage.removeItem('fitly_results');
localStorage.removeItem('fitly_history');
localStorage.removeItem('fitly_favorites');
```

---

## 🖥️ UI 구조

```
HEADER: "🧾 Fitly Local"
 ├─ 앱 로고 및 부제목

MAIN SECTION
 ├─ 입력 카드
 │   ├─ 날짜/시간 입력
 │   ├─ 위치 텍스트 입력
 │   ├─ 행사 드롭다운
 │   ├─ 스타일 드롭다운
 │   └─ [코디 추천 받기] [초기화]
 └─ 결과 영역
     ├─ 코디 카드 #1
     ├─ 코디 카드 #2
     └─ 코디 카드 #3

FOOTER
 └─ LocalStorage 상태 + 저작권

THEME TOGGLE (고정 위치)
 └─ 🌙/☀️ 아이콘
```

### UI 노트
- 반응형 그리드 레이아웃 (CSS Flex/Grid)
- 기본 다크 테마
- 카드 기반 코디 표시
- 저장된 데이터 복원 알림
- 테마 토글 버튼

---

## 🧩 기술 스택

| 레이어 | 기술 |
|-------|------|
| **UI/UX** | HTML5 + CSS3 (반응형, 그리드 기반) |
| **로직** | Vanilla JavaScript (ES6+) |
| **저장소** | LocalStorage API |
| **프레임워크** | 없음 |
| **호스팅** | GitHub Pages / Netlify / Vercel |
| **날씨** | Mock 데이터 (날짜 기반) |

---

## 📊 MVP 성공 지표

| 지표 | 목표 |
|------|------|
| LocalStorage 지속률 | ≥ 95% |
| 입력 → 추천 변환 | ≥ 90% |
| 평균 페이지 체류 시간 | ≥ 2분 |
| 초기화 기능 사용률 | ≤ 10% |
| 사용자 만족도 (테스트 그룹) | ≥ 4.3/5 |

---

## 🚀 실행 방법

### 1. 파일 다운로드
```bash
# fitly-local 폴더의 모든 파일을 로컬에 복사
```

### 2. 로컬 서버 실행 (선택사항)
```bash
# Python 3
python -m http.server 8000

# Node.js (http-server)
npx http-server -p 8000

# PHP
php -S localhost:8000
```

### 3. 브라우저에서 열기
```
http://localhost:8000
```

또는 `index.html` 파일을 직접 브라우저로 열 수 있습니다.

---

## 📁 디렉토리 구조

```
fitly-local/
├── index.html          # 메인 UI (입력 폼 + 결과 영역)
├── style.css           # 반응형 스타일링 (카드, 레이아웃, 테마)
├── app.js              # 로직 + LocalStorage 관리
└── README.md           # 프로젝트 문서
```

---

## 🔒 비기능 요구사항

- 백엔드 통신 없음
- 쿠키나 사용자 추적 없음
- 반응형 레이아웃 (모바일 퍼스트)
- 로컬 브라우저 로드 시간 < 1.5초
- 오프라인 동작 가능

---

## 💡 차별화 포인트

- 100% **백엔드 프리**, 모든 데이터가 로컬 저장
- **오프라인 동작**, 가볍고, 설정 없음
- **LocalStorage**를 통한 지속적 사용자 메모리
- 컨텍스트 기반 코디 생성 로직

---

## 🔮 향후 로드맵

| 단계 | 초점 |
|------|------|
| **Phase 1** | 정적 버전 구현 (입력 → 결과 → 로컬 저장) |
| **Phase 2** | 로드 시 복원 로직 + 초기화 기능 |
| **Phase 3** | 수동 날씨 입력 옵션 추가 |
| **Phase 4** | 테마 전환 + "즐겨찾기 코디" 저장 |
| **Phase 5** | 날씨 API 또는 제품 API 통합 (선택사항) |

---

## 📄 라이선스

MIT License

---

## 🧾 요약

Fitly Local은 **컨텍스트 기반 코디 추천**을 순수 프론트엔드 로직으로 제공합니다. **LocalStorage**를 활용한 깔끔하고 데이터 지속적인 UX를 제공하며, 오프라인 데모, 해커톤 프로토타입, 가벼운 PWA 기반으로 적합합니다.

---

**Made with ❤️ using Cursor AI**

