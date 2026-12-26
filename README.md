# 우리들의 배움탐험 v0.16
정적 웹앱 개발 후보. Node.js에서 `node test-node.cjs` 실행. 로컬 확인은 `python -m http.server 8000` 후 localhost:8000 접속. 실제 배포는 HTTPS 필요.
## GitHub Pages
kids-learning 저장소 생성 후 이 디렉터리 내부 파일을 main 루트에 업로드. Settings > Pages > Deploy from a branch > main / (root). 실제 주소에서 설치, 음성, 오프라인, 업데이트, 두 프로필 및 백업 복원 확인. 개인 학습 기록과 백업 JSON은 커밋하지 않는다.
## 구조
content.js/questions.js: 콘텐츠 및 출제 규격. engine.js: 채점. storage.js: 저장 및 복원. history.js: 이력. practice.js: 자유학습. games.js: 보상. parent.js: 통계. app.js: 화면 통합. sw.js: 오프라인 캐시.
