# 배움탐험: 로컬 우선·교환 가능한 동기화 설계 후보 (2027-01-01 KST)

아직 Firebase 프로젝트, 로그인, 운영 전송, 보안 규칙 배포가 없다. 현 Supabase 및 기존 공개 앱은 그대로 유지한다. 이 디렉터리의 연결 코드는 일반 앱에 로드되지 않는 검증 후보다.

## 구조

```
아이 학습 → 기기 저장소 (기존 localStorage/IndexedDB·archived 기록)
            ├─ 검증된 공통 가족 JSON → 기기 밖 파일 백업 (서버 무관)
            └─ 기존 공통 분할·해시·충돌 판정·복원
                 └─ 전송 계약 head / block / stage / commit
                      ├─ 기존 Supabase (현재 유지)
                      └─ Firebase Auth + Firestore (후보)
```

- 학습 화면과 원본 데이터 형식을 바꾸지 않는다. 새 `portable-backup.js`는 기존 v2 JSON에 SHA-256과 바이트 수만 추가하므로 이전 앱에서도 기본 자료 형식은 읽을 수 있다. 새 앱은 해시가 포함된 파일을 복원하기 전 검증하고, 기존 해시 없는 백업은 기존 보호 절차를 유지한다. 부모 PIN/복구 코드, 서버 토큰은 기존과 같이 가족 백업에서 제외된다. 파일을 별도 저장 장치/부모가 관리하는 백업 위치에 보관할 때만 기기 장애에도 독립적이다. 자동 외부 파일 백업은 추가 권한 없이는 보장하지 않는다.
- Firestore에 저장하는 연결 후보는 기존 `cloudUpload`, `cloudDownload`, `cloudReadParentReport` 등을 그대로 이용한다. 변경 없는 일상 동기화는 기존 비교 경로에서 쓰지 않는다. 새 데이터만 내용 해시로 저장하고, 이전 확정 포인터를 보존하며, 동시 수정은 서버 transaction의 revision 비교로 차단한다. Firestore 1 MiB 문서 제한은 큰 논리 객체를 보수적인 Unicode 경계 조각으로 분리하여 넘지 않는다. 읽기는 서버에서 가져오고 원본 전체 해시를 다시 계산한다.
- 개인 가족용 Firebase Auth UID로 서버 경로 분리. 규칙은 소유자 get 및 불변 객체 create, 조건부 head create/update만 허용한다. 다른 UID·비로그인·목록 및 삭제/객체 변조는 거부한다. 규칙에서 SHA-256 계산이나 전체 역사 참조 존재 여부를 서버 강제하지 못한다. 기존 Supabase SQL의 전체 서버 대조와 같다고 주장하지 않는다. 클라이언트 검증·새 참조 stage·CAS·저장 후 정확한 재조회로 보완하고 실제 emulator/기기 시험을 게이트로 둔다. 스냅샷 누적에 대한 안전한 정리도 독립 백업과 최신·직전 참조 입증 후 별도 설계한다. 현 후보는 임의로 삭제하지 않는다.
- 인증은 Google 기존 계정으로만 검토. SDK가 로그인 유지 여부를 관리하며 직접 토큰을 기존 Supabase 키에 입력하지 않는다. 일시 로그인 기본, 가족 전용 기기에서 부모 명시 동의가 있는 경우 유지. 별도 provider/project/uid 기준점 사용. 두 자녀 별도 기록·동시 변경 충돌 보호를 유지. 현재 기존 인증/자동 실행 코드는 Supabase를 쓰며 Firebase UI 연결은 실 프로젝트 설정·브라우저 시험 이후 한 번만 바꾼다.
- 한 서버가 소실된 경우 외부 검증 백업을 소유자가 선택해 새 빈 서버로 이전할 수 있다. 확인 불가 서버를 빈 서버로 해석하지 않는다. 기존 양쪽 자료가 다르거나 새 서버가 이미 차 있으면 비교/보존을 먼저 요구한다. 전환은 사용자 명시 승인 후 단일 활성 서버만 유지한다.

## 무료 실제 연결 준비 순서 (후보 검증 후)

1. Firebase Console에서 기존 Google 계정으로 가족용 독립 프로젝트 생성, Spark 유지(결제 연결·Analytics 불필요). 가입 이메일을 새로 생성하지 않는다.
2. Firebase Authentication Google 제공자 활성, 실제 공개 도메인 등록. 웹 Google popup 로그인 및 설치형 Android PWA를 테스트한다. 브라우저 third-party-storage가 차단되는 redirect 방식은 공식 가이드에 맞춘 Firebase Hosting 보조 경로 등 별도 검증 전 사용하지 않는다.
3. Firestore Standard 데이터베이스 생성, 제시 규칙·인덱스 설치. 실제 가족 계정이나 데이터가 없는 합성 계정에서 로그인/권한 거부/동시 수정/오프라인/다시 붙음/긴 자료 시험. 비공개 개인 원본 값·서비스 계정 키를 저장소에 올리지 않는다.
4. 기존 로컬과 Supabase의 접근 가능한 사본을 정확히 백업하고 비교. 이전 대상 선택 및 기존 자동 동기화 중지/신규 활성화는 별도 승인. 신규 Firebase에서 저장→재조회→복원 검증 후에만 공급자 전환. 실패 시 현재 앱·기록·서버 유지.
5. 독립 파일의 부모 통제 위치에 복사본 보관, 주기/백업 다운로드 접근성 확인. 가족 기록이 없던 새로운 기기에 함부로 덮어쓰지 않는다.

출처: https://firebase.google.com/docs/firestore/quotas , https://firebase.google.com/docs/firestore/security/rules-conditions , https://firebase.google.com/docs/auth/web/google-signin , https://firebase.google.com/docs/auth/web/auth-state-persistence , https://firebase.google.com/docs/auth/web/redirect-best-practices , https://firebase.google.com/docs/projects/billing/firebase-pricing-plans .

## 시험

```sh
node firebase/test-firebase-candidate.cjs
node firebase/test-firebase-sdk-port.cjs
node release-check.cjs
# deps: firebase, @firebase/rules-unit-testing, firebase-tools, Java runtime
# local demo only; no production project or credentials
firebase emulators:exec --only firestore --project demo-kids-learning-148 --config firebase/emulator.json "node firebase/test-firebase-emulator.cjs"
```

실제 Emulator/Google 로그인·실기기·가족 동기화 및 공개 배포는 각각 따로 확인한다.

### 2027-01-01 09:15 KST 실증
로컬 demo 프로젝트의 Cloud Firestore Emulator v1.19.8 및 실제 Firebase JS SDK의 getDocFromServer/transaction 경로를 사용했다. 초기 저장→두 번째 변경 블록 1개→직전 복구, 대형 한글/이모지 조각, 실제 동시 두 기기 CAS(1개 성공/1개 거절), 비로그인·다른 가족 읽기/목록·파일 수정·삭제·revision 건너뜀·다른 경로 등 10개 위반 거절 성공. 운영 서버나 결제 사용 없음. 최신 CLI 의존 패키지 다운로드 404 때문에 로컬 격리 환경에서 CLI 14.23.0으로만 실행했고 운영 의존성으로 추가하지 않았다. 초기 VM/SDK realm 차이를 시험 어댑터에서 바로 잡았으며 실제 보안 규칙은 완화하지 않았다. 실제 Google 계정 및 모바일/PWA 로그인은 미검증이고 기존 Supabase 인증/자동 저장 경로에는 이 후보가 연결되지 않은 상태이다.

### 2027-01-01 09:45 KST 이후 연결 후보 (v0.148, 미배포)
실제 새 Firebase 프로젝트 Spark/서울, Google 제공자와 기존 GitHub Pages 도메인 및 웹앱 등록, 게시 규칙의 합성 UID 조회 3종 검증이 완료되었다. 공개 v0.145는 아직 Supabase이며 기존 가족 정보는 전송하지 않았다. 이 후보는 `cloud-family.js` 및 `cloud-auto.js`의 기존 비교·충돌·리포트·복원·자동재개를 공유한다. Firebase SDK는 부모가 Google 준비를 누르거나 이전에 승인한 동일 기기 자동 연결을 복원할 때만 불러온다. 새 이메일 가입 없이 Google 팝업을 사용하며, 기본 메모리 인증 / 일치 확인 후 기기 동의 시 SDK 지속 로그인으로 전환한다. 앱의 연결 키에는 Firebase provider/project/uid/generation만 남기고 토큰·비밀번호를 다시 저장하지 않는다. 기존 이메일 연결은 별도 펼침 메뉴로 보존하고 활성 연결이 존재하면 동시 Firebase 연결을 차단한다. 새로운 Firebase 서버가 비었다는 실제 조회 및 출처 선택 확인 후에만 첫 업로드를 제안하고, SHA 검증된 독립 가족 백업 다운로드를 먼저 시작한다. 다운로드가 실제 기기에 저장되는지는 사용자가 확인해야 한다. 계정 변경, 미확인 서버, 최초 충돌, 오프라인은 덮어쓰지 않는다.

릴리스 전 필수 게이트: 실제 모바일/PWA Google 팝업 및 가족 계정 로그인(부모 승인), 동일 Google 계정 두 실기기 수신 및 기록 비교, 기존 모든 기기의 이전 서버 자동 연결 종료 및 백업 확인, 가족 전용 계정 UID 제한(현재 공개 가능한 규칙은 다른 가족 UID의 접근 자체는 금지하지만 임의 Google 로그인 사용자 자신의 별도 공간까지 금지하지 않음), 실제 서버 저장/재조회/복구 확인. 정확한 부모 UID는 별도 승인된 첫 로그인에서 확인 후 실제 규칙에서 하나만 허용하고 공개 저장소에 남기지 않는다. 실제 Supabase 소실/미확인 상태를 비어 있음으로 간주하지 않는다. 기존 운영 배포나 실제 가족 기록 쓰기 등 별도 승인을 대신하지 않는다.

`node firebase/test-firebase-runtime148.cjs`: 격리 합성 SDK를 실제 공통 UI/자동 동기화 함수에 연결해 두 기기 첫 저장/복원/자동 변경 수신, 최초 충돌 보존, 계정 변경·오프라인·기존 서버 동시 연결 방지, 앱 키에 인증 토큰 없음, 로그인/기록 변경 분리 및 무변경 쓰기 0 확인. `test-firebase-runtime148-browser.cjs`: PC 800px·모바일 360px 실제 UI 및 모의 SDK 경로를 CI에서 검증하는 신규 시험(실제 Google 계정 아님). 실제 Android/Google OAuth·공개 배포는 미검증.
