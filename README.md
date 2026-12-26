# 우리들의 배움탐험 v0.19
정적 웹앱 개발 후보. Node.js에서 `node test-node.cjs` 실행. 로컬 확인은 `python -m http.server 8000` 후 localhost:8000 접속. 실제 배포는 HTTPS 필요.
## GitHub Pages
kids-learning 저장소 생성 후 이 디렉터리 내부 파일을 main 루트에 업로드. Settings > Pages > Deploy from a branch > main / (root). 실제 주소에서 설치, 음성, 오프라인, 업데이트, 두 프로필 및 백업 복원 확인. 개인 학습 기록과 백업 JSON은 커밋하지 않는다.
## 구조
content.js/questions.js: 콘텐츠 및 출제 규격. engine.js: 채점. storage.js: 저장 및 복원. history.js: 이력. practice.js: 자유학습. games.js: 보상. parent.js: 통계. app.js: 화면 통합. sw.js: 오프라인 캐시.

v0.17: 기존 3개 문해력 사실 출처 대조, 저장 실패시 학습·프로필 전환 보호, 백업 텍스트 안전 표시. 실제 전체 교과과정 매핑 및 콘텐츠 보강은 미완료. GitHub Actions에서 Node 검증과 실제 Chromium 검증을 수행한다. 학습 기록은 브라우저에 보관되며 GitHub에 저장하지 않는다. 음성 인식은 기기/브라우저의 서비스에 의존하며 마이크는 선택 사항이다.

v0.18: 신규 날짜부터 사실 지문 16개(기존 3개 포함), 학년별 추천 범위와 경제·자산 자유학습. 초3부터 주식/채권/부동산/위험 기본. 용돈기입장은 기록용으로 실제 거래나 투자 기능이 없다. 수입·지출·저축·인출·목표를 각 자녀의 기존 프로필 키 및 백업에 포함한다. 돈 기록 변경은 마지막 항목 취소로 정정한다. 기존 날짜의 문제 스냅샷·기록을 일괄 변경하지 않는다.

v0.19: Android Chrome 앱 설치 버튼 및 설치 완료/취소/미지원 안내, standalone 표시. 기존 PWA와 동일한 URL·manifest id, 로컬 저장 프로필·학습 기록 유지. 이미 설치한 앱은 다시 설치할 필요가 없다. 브라우저 설치가 제한된 경우 Chrome 메뉴에서 수동 설치한다. 별도 APK 또는 구글 플레이 배포는 아니다.
