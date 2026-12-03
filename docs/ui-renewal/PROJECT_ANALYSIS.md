# 유리야 프로젝트 분석

## 범위와 규모

최유리 팬 커뮤니티 프런트엔드의 정적 소스 분석이다. 기준은 작업 시작 시점의 깨끗한 Git 작업 트리다. `src`에 추적 파일 486개가 있고 JS·JSX·CSS는 367개다. 정적 에셋 119개는 파일 수에만 포함했다. `node_modules`, `dist`, 바이너리, 대형 이미지와 환경 변수 값은 열지 않았다. 화면 동작은 실행 검증 전이다.

| 경로 | 파일 수 | 역할 |
| --- | ---: | --- |
| `src/App.jsx`, `src/RouterList.jsx` | 2 | 루트 마운트, 상태·라우터 Provider, 브라우저 경로 정의 |
| `src/pages/` | 36 | 라우트 화면 26개, 배경·Outlet 3개, 인증·오류 스타일 7개 |
| `src/components/` | 271 | 레이아웃과 홈·게시판·글·에디터·프로필·검색·관리·채팅·모달 등 기능 UI |
| `src/common/`, `src/styles/` | 7 + 1 | 공통 스타일 프리미티브, 프로필, 스켈레톤, 스크롤, 전역 CSS |
| `src/apis/` | 39 | Axios 인스턴스와 도메인별 API 래퍼 |
| `src/constants/` | 6 | 게시판, 랭킹, 상점, 인벤토리, 업적, 출석 문구 |
| `src/recoil/`, `src/hooks/`, `src/util/` | 1 + 1 + 3 | 가입 상태, 사용자 정보 훅, 표시용 날짜·공감·출석 헬퍼 |
| `src/assets/`, `public/` | 119 + 2 | UI 정적 자산과 파비콘 |

## 기술 스택과 설정

아래 버전은 `package-lock.json`의 설치 해석값이다. `package.json`은 직접 의존성을 캐럿 범위로 선언한다.

| 분야 | 직접 의존성 |
| --- | --- |
| 런타임·라우팅·스타일 | React / React DOM 18.3.1, React Router DOM 7.2.0, styled-components 6.1.15 |
| 상태·네트워크 | Recoil 0.7.7, Axios 1.8.1, STOMP 7.2.1, SockJS 1.6.1 |
| 콘텐츠·시각화 | React Quill 2.0.0, React Markdown 10.1.0, DOMPurify 3.2.5, Swiper 11.2.6, Nivo core / calendar / line 0.99.0, React Copy to Clipboard 5.1.0 |
| 빌드·정적 검사 | Vite 5.4.14, React 플러그인 4.3.4, ESLint 및 @eslint/js 9.21.0, React 플러그인 7.37.4, Hooks 5.2.0, Refresh 0.4.19, globals 15.15.0 |
| 타입 지원 | @types/react 18.3.18, @types/react-dom 18.3.5. 앱의 소스는 JS/JSX |

- `package.json`은 ESM과 `dev`, `build`, `lint`, `preview` 스크립트를 정의한다. 테스트 스크립트 선언은 없다.
- `vite.config.js`는 React 플러그인, `@ → src`, `global → window`, 베이스 `/`를 지정한다. `jsconfig.json`이 에디터 경로 별칭을 맞춘다.
- `eslint.config.js`는 JS/JSX에 브라우저 전역, React·Hooks·Refresh 규칙을 적용하고 `dist`를 제외한다. `vercel.json`은 점이 없는 경로를 루트로 재작성해 SPA 직접 진입을 지원한다.

## 진입점과 구조

- `index.html`의 `#root` → `src/App.jsx`의 `createRoot` → `StrictMode` → `RecoilRoot` → `RouterProvider` 순서다. 전역 CSS는 App에서 한 번 가져온다.
- `src/RouterList.jsx`의 `createBrowserRouter`가 인증 셸, 커뮤니티 셸과 동적 게시판, 전역 오류 분기를 만든다. 동적 분기와 페이지 집계는 [페이지 인벤토리](PAGE_INVENTORY.md), 셸·헤더 구성은 [컴포넌트 분석](COMPONENT_ANALYSIS.md)에 있다.
- 일반적인 파일 구성은 기능 디렉터리의 `index.jsx` 기본 내보내기와 `styles.js` named export다. `S`는 지역 스타일, `BC`는 공통 스타일에 주로 사용하고, `$size` 등 transient props와 인라인 스타일을 병용한다. 별칭·상대 경로가 혼용되고 `style.js`·`styls.js` 변형도 있다. 에디터에는 별도 CSS가 있다.
- `src/constants/boardGroup.js`의 `BOARD_GROUPS`, `BOARD_BY_PATH`, `BOARD_BY_ID`는 표시명·아이콘뿐 아니라 게시판 ID와 경로의 계약이다. 나머지 상수는 `rankings.js`, `shops.js`, `inventorys.js`, `achievements.js`, `attendanceMessgae.js`에서 각 화면 데이터의 유형이나 표시값을 매핑한다.

## 상태, API, 인증과 권한

- `src/recoil/atom.jsx`의 `signupState`가 인증 단계의 `method`, `email`을 연결한다. 대다수 UI는 지역 `useState`와 `useEffect`를 사용한다. 목록·검색의 쿼리, 상세 이동의 `location.state`, 가입 양식의 진입 상태도 기능 상태다.
- `src/hooks/localStorage.js`는 `userInfo` 스냅샷으로 초기화하고 스냅샷이 있을 때 마운트 후 `user.getLocalInfo`로 갱신한다. 훅 호출자가 각자 지역 상태를 가진다. 인증 성공 시 캐시를 쓰고 로그아웃·갱신 실패 경로에서 캐시를 제거한다. 헤더나 내비게이션 마운트 방식을 바꾸면 인증 정보 갱신 횟수가 달라질 수 있다.
- `src/apis/instance.js`는 `VITE_BACKEND_BASE_URL`과 `withCredentials`를 사용한다. 401/403에 대해 토큰 갱신을 한 번 시도하고, 동시 실패 요청을 큐에 두었다가 재요청한다. `src/apis/authentication.js`는 별도 인증 요청도 다룬다. 대부분 화면은 도메인 래퍼의 `response.data`를 직접 소비한다. 실시간 메시지 연결은 `src/components/chat/chatPage/index.jsx`의 STOMP/SockJS 흐름이다.
- `src/pages/auth/`, `src/pages/callback/`은 이메일 로그인·가입·비밀번호 재설정과 OAuth 콜백을 담당한다. UI 권한은 중앙 라우트 가드 없이 각 기능에 분산되어 있다. `home/loginInfo`는 관리자 진입 링크, `components/manage/index.jsx`는 ADMIN 전용 섹션, `components/board/calendarBoard`와 `pollBoard`는 관리자·매니저 액션, `components/post/basicPost`와 옵션 모달은 로그인·작성자·역할 조건을 사용한다. 서버 권한 적용은 이번 정적 분석 범위 밖이다.

## 기존 기능 보호 경계

| 수정 가능한 표현 계층 | 보호할 기능 계약 |
| --- | --- |
| 레이아웃 배치, 타이포그래피, 색상과 간격, 테두리, 아이콘 표현, 반응형 그리드, 상태 메시지의 시각 표현 | 기존 URL·파라미터·쿼리·이동 state·히스토리, `Outlet` 위치에 따른 마운트 수명, 스크롤 동작 |
| 입력·버튼·링크·모달의 시맨틱 구조, 포커스 표시, 테마와 모션 | 이벤트·Props·Callback 시그니처와 실행 순서, 입력값·검증·disabled·성공/실패 분기, ref·키·포커스 의존성 |
| API 상태별 표시 컴포넌트와 배치 | 메서드·요청 옵션·페이로드·응답 해석·재시도·갱신 큐, Recoil atom과 사용자 캐시, 회원·작성자·관리 권한 조건 |
| 본문·이미지·차트의 표시 컨테이너 | `useEffect` 의존성·실행 횟수·cleanup, 업로드·정제·저장 콘텐츠 호환성, 서버·DB·환경 설정 |

UI와 기능이 함께 있는 파일 및 회귀 조건은 [컴포넌트 분석](COMPONENT_ANALYSIS.md)과 [리뉴얼 계획](RENEWAL_PLAN.md)을 참조한다.
