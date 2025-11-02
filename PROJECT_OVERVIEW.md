# 📋 프로젝트 개요

## 🎯 프로젝트 목표

**My Vibe Coordinator** 프로젝트는 사용자의 날씨, 위치, 행사 유형, 개인 스타일을 분석하여 맞춤형 코디를 추천하는 웹 애플리케이션입니다.

---

## 📦 포함된 버전

이 프로젝트는 **두 가지 완전히 다른 구현 버전**을 포함합니다:

### 1️⃣ Fitly Local (신규 추가 ✨)

**타입:** 순수 프론트엔드 웹앱 (백엔드 불필요)  
**위치:** `fitly-local/`  
**기술 스택:** HTML + CSS + Vanilla JavaScript

**특징:**
- ✅ LocalStorage를 사용한 영구 저장
- ✅ 100% 오프라인 동작 가능
- ✅ 서버 설정 불필요
- ✅ 다크/라이트 테마 지원
- ✅ 룰 기반 코디 추천 엔진

**사용 시나리오:**
- 빠른 프로토타입 데모
- 오프라인 환경
- 서버 비용 부담 없이 배포
- 프론트엔드 전용 데모

**실행 방법:**
```bash
cd fitly-local
python3 -m http.server 8001
# http://localhost:8001 접속
```

---

### 2️⃣ My Vibe Coordinator (Flask 버전)

**타입:** 풀스택 웹 애플리케이션  
**위치:** 루트 디렉토리  
**기술 스택:** Python Flask + HTML + CSS + JavaScript

**특징:**
- ✅ OpenWeatherMap API 연동
- ✅ Mock 제품 데이터베이스
- ✅ Flask REST API
- ✅ 실시간 날씨 데이터
- ✅ 세 가지 코디 + 제품 추천

**사용 시나리오:**
- 실제 날씨 기반 추천
- 제품 링크 및 쇼핑 연동
- 서버 기반 확장 가능
- 프로덕션 배포

**실행 방법:**
```bash
# 가상환경 설정
python -m venv venv
source venv/bin/activate  # macOS/Linux

# 패키지 설치
pip install -r requirements.txt

# 서버 실행
python app.py
# http://localhost:5000 접속
```

---

## 🔄 두 버전의 차이점

| 항목 | Fitly Local | My Vibe Coordinator |
|------|-------------|---------------------|
| **백엔드** | 없음 | Python Flask |
| **데이터 저장** | LocalStorage | 서버 메모리 (임시) |
| **날씨 데이터** | Mock (날짜 기반) | OpenWeatherMap API |
| **제품 추천** | 없음 | Mock 제품 DB |
| **오프라인** | ✅ 완전 지원 | ❌ 인터넷 필요 |
| **설정 난이도** | 매우 쉬움 | 보통 |
| **배포** | 정적 호스팅 가능 | 서버 필요 |
| **코드 복잡도** | 낮음 | 중간 |

---

## 🎨 공통 기능

두 버전 모두 다음 기능을 공유합니다:

1. **사용자 입력**
   - 날짜 & 시간
   - 위치
   - 행사 유형 (데이트, 업무, 여행 등)
   - 개인 스타일 (미니멀, 캐주얼, 스트릿 등)

2. **코디 추천**
   - 3가지 다른 스타일의 코디 제안
   - 룰 기반 추천 엔진
   - 컨텍스트 고려 (날씨, 행사, 스타일)

3. **UI/UX**
   - 반응형 디자인 (모바일 친화적)
   - 카드 기반 레이아웃
   - 부드러운 애니메이션
   - 직관적인 인터페이스

---

## 🚀 선택 가이드

### Fitly Local을 선택하는 경우

- ✅ 빠른 데모가 필요할 때
- ✅ 서버 없이 테스트하고 싶을 때
- ✅ 오프라인 환경에서 사용
- ✅ 정적 호스팅 (GitHub Pages, Netlify) 배포
- ✅ 프론트엔드 스킬만 사용

### My Vibe Coordinator를 선택하는 경우

- ✅ 실제 날씨 API 연동 필요
- ✅ 제품 링크 및 쇼핑 기능 필요
- ✅ 서버 기반으로 확장 계획
- ✅ 사용자 계정 및 저장 기능 계획
- ✅ Python 백엔드 스킬 활용

---

## 📚 문서 구조

```
프로젝트 루트/
├── README.md                    # 메인 프로젝트 문서
├── PROJECT_OVERVIEW.md         # 이 파일 (전체 개요)
├── Fitly_PRD.md                # 오리지널 PRD (Flask 버전)
├── vibecoodi.md                # LocalStorage 버전 PRD
│
├── Flask 버전 파일들...
├── app.py
├── templates/
├── static/
│
└── fitly-local/                # LocalStorage 버전
    ├── README.md               # Fitly Local 문서
    ├── index.html
    ├── style.css
    └── app.js
```

---

## 🧪 테스트 방법

### Fitly Local 테스트

1. `fitly-local/index.html`을 브라우저로 직접 열기
2. 또는 로컬 서버로 실행
3. 입력 폼 작성 후 "코디 추천 받기" 클릭
4. LocalStorage에 저장 확인
5. 페이지 새로고침 후 복원 기능 확인
6. 테마 전환 버튼 테스트

### My Vibe Coordinator 테스트

1. Flask 서버 실행
2. 브라우저에서 접속
3. 입력 폼 작성 후 제출
4. 날씨 정보 표시 확인
5. 3가지 코디 + 제품 링크 확인

---

## 🔮 향후 계획

### 공통 개선
- [ ] 클립 이미지 기반 유사도 분석 (CLIP)
- [ ] 사용자 피드백 루프
- [ ] SNS 공유 기능
- [ ] AR 가상 체험

### Fitly Local 개선
- [ ] PWA 지원 (Service Worker)
- [ ] IndexedDB로 대용량 저장
- [ ] 날씨 API 옵션 추가
- [ ] 즐겨찾기 코디 저장

### My Vibe Coordinator 개선
- [ ] 실제 제품 API 연동 (Musinsa, 29cm 등)
- [ ] 사용자 계정 및 저장
- [ ] 협업 필터링 개인화
- [ ] AI 채팅 스타일리스트

---

## 💡 개발자 노트

이 프로젝트는 두 가지 접근 방식을 보여줍니다:

1. **프론트엔드 우선 (Fitly Local)**: 빨리 빌드하고 빠르게 테스트
2. **풀스택 (My Vibe Coordinator)**: 확장 가능한 프로덕션 앱

각 버전은 독립적으로 실행 가능하며, 필요한 기능에 따라 선택하면 됩니다.

---

## 📄 라이선스

MIT License

---

**Made with ❤️ using Cursor AI**

