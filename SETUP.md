# My Vibe Coordinator 설정 가이드

## 🚀 빠른 시작

### 1단계: 가상환경 활성화
```bash
source venv/bin/activate  # macOS/Linux
# 또는
venv\Scripts\activate     # Windows
```

### 2단계: 패키지 설치 (이미 설치됨)
```bash
pip install -r requirements.txt
```

### 3단계: 애플리케이션 실행
```bash
python app.py
```

### 4단계: 브라우저에서 접속
```
http://localhost:5000
```

## 📝 사용 방법

### 기본 사용
1. **위치 입력**: 원하는 도시 이름 입력 (예: Seoul, KR)
2. **행사 유형 선택**: 데이트, 업무, 여행, 일상 중 선택
3. **개인 스타일 선택**: 캐주얼, 미니멀, 스트릿, 포멀, 로맨틱 중 선택
4. **날짜 & 시간 선택**: 코디를 위해 필요한 날짜/시간 선택
5. **코디 추천 받기**: 버튼 클릭하여 3가지 코디 추천 받기

### 결과 확인
- **날씨 정보**: 현재 위치의 날씨 조건 확인
- **추천 코디**: 3가지 다른 스타일의 코디 제안
- **제품 링크**: 각 아이템의 구매 링크 확인
- **스타일링 팁**: AI가 제안하는 스타일링 가이드

## 🌤️ 날씨 API 설정 (선택사항)

OpenWeatherMap API를 사용하려면:

1. [OpenWeatherMap](https://openweathermap.org/api)에서 API 키 발급
2. 환경 변수 설정:
```bash
export WEATHER_API_KEY="your-api-key-here"
```

> **참고**: API 키가 없어도 Mock 데이터로 테스트 가능합니다.

## 🛠️ 개발 모드

디버그 모드로 실행:
```bash
python app.py
```

기본적으로 `debug=True` 모드로 실행되며, 코드 변경 시 자동으로 재시작됩니다.

## 📊 프로젝트 구조

```
open.ai.test/
├── app.py                    # Flask 메인 애플리케이션
│   ├── Weather API 통합
│   ├── 코디 추천 엔진
│   └── 제품 데이터베이스
├── requirements.txt          # Python 패키지 목록
├── README.md                 # 프로젝트 개요
├── SETUP.md                  # 설정 가이드 (현재 파일)
├── templates/
│   └── index.html           # 메인 HTML 템플릿
└── static/
    ├── css/
    │   └── style.css        # 스타일시트
    └── js/
        └── main.js          # JavaScript 로직
```

## 🔍 주요 기능

### ✨ 구현된 기능
- ✅ 사용자 입력 폼
- ✅ 날씨 API 통합 (OpenWeatherMap)
- ✅ 룰 기반 코디 추천 엔진
- ✅ 제품 데이터베이스 (Mock)
- ✅ 반응형 UI/UX
- ✅ 3가지 코디 추천
- ✅ 스타일링 팁 제공

### 🚧 향후 추가 예정
- [ ] 실제 제품 API 연동
- [ ] 사용자 계정 및 저장 기능
- [ ] 이미지 AI 분석
- [ ] SNS 공유 기능
- [ ] AR 가상 체험

## 🐛 문제 해결

### 포트 충돌
기본 포트 5000이 사용 중인 경우 `app.py`에서 포트 변경:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

### 모듈 오류
가상환경이 활성화되어 있는지 확인:
```bash
which python  # venv 내 python 경로 확인
```

### CSS/JS 로드 실패
정적 파일 경로 확인:
- `static/css/style.css`
- `static/js/main.js`
- `templates/index.html`

## 📞 지원

문제가 발생하면:
1. 터미널의 에러 메시지 확인
2. 브라우저 콘솔 확인 (F12)
3. README.md 확인
4. GitHub Issues 생성

---

Made with ❤️ by Cursor AI

