# 🚀 Fitly Local 빠른 시작 가이드

## 3단계로 시작하기

### 1️⃣ 실행 방법 선택

**옵션 A: 로컬 서버 (권장)**
```bash
cd fitly-local
python3 -m http.server 8001
# 브라우저에서 http://localhost:8001 접속
```

**옵션 B: 직접 열기**
```bash
cd fitly-local
# index.html 파일을 브라우저로 더블클릭
```

**옵션 C: Node.js http-server**
```bash
cd fitly-local
npx http-server -p 8001
```

### 2️⃣ 사용하기

1. **입력 폼 작성**
   - 날짜 & 시간 선택
   - 위치 입력 (예: "서울 성수")
   - 행사 유형 선택
   - 개인 스타일 선택

2. **"코디 추천 받기" 클릭**

3. **결과 확인**
   - 3가지 코디 카드 표시
   - LocalStorage에 자동 저장

4. **페이지 새로고침**
   - "복원" 버튼 클릭하여 저장된 데이터 로드

### 3️⃣ 기능 테스트

- ✅ **데이터 저장 확인**: 브라우저 개발자 도구 → Application → LocalStorage
- ✅ **테마 전환**: 우측 하단 🌙/☀️ 버튼
- ✅ **초기화**: "초기화" 버튼으로 모든 데이터 삭제

## 🐛 문제 해결

### LocalStorage가 작동하지 않는 경우
- 브라우저가 Private/Incognito 모드인지 확인
- 브라우저 설정에서 LocalStorage 활성화 확인

### CSS가 적용되지 않는 경우
- 로컬 서버로 실행했는지 확인
- 브라우저 콘솔에서 에러 확인

### 페이지가 비어 있는 경우
- `index.html`, `style.css`, `app.js` 파일이 모두 같은 폴더에 있는지 확인

## 📱 배포하기

### GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
# GitHub Settings → Pages → Source: main branch
```

### Netlify
```bash
# netlify 설치
npm install -g netlify-cli

# 배포
cd fitly-local
netlify deploy --prod
```

### Vercel
```bash
# vercel 설치
npm install -g vercel

# 배포
cd fitly-local
vercel --prod
```

## 🎯 다음 단계

- [ ] 실제 날씨 API 연동 추가
- [ ] PWA 지원 (Service Worker)
- [ ] IndexedDB로 대용량 저장
- [ ] 즐겨찾기 코디 기능
- [ ] SNS 공유 기능

**즐거운 코딩되세요! 🎉**
