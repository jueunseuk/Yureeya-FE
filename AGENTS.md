# 유리야 UI 리뉴얼 작업 규칙

## 시작점

- 유리야는 최유리 팬 커뮤니티다. React 18, JavaScript, Vite, React Router, styled-components, Recoil을 유지한다. 기존 서버는 Java/Spring Boot와 MySQL이다.
- `src/pages/`는 라우트 화면, `src/components/`는 기능 UI와 레이아웃, `src/common/`은 기존 공통 UI, `src/styles/`는 디자인 토큰과 전역 스타일이다. `src/apis/`, `src/recoil/`, `src/hooks/`, `src/util/`의 기존 동작과 디렉터리·import 구조를 보존한다.
- 작업 전 [진행 상태](docs/ui-renewal/PROGRESS.md), [프로젝트 분석](docs/ui-renewal/PROJECT_ANALYSIS.md), [페이지 인벤토리](docs/ui-renewal/PAGE_INVENTORY.md)를 참고한다. Phase 3 디자인 방향은 승인되었다. Phase 4–7은 승인된 토큰과 레이아웃을 기준으로 계속 진행한다.

## 기능 보존

- CSS, styled-components, 화면 JSX·레이아웃, 공통 UI, 접근성, UI 전용 상태와 인터랙션을 수정할 수 있다. 라우트 경로·쿼리·이동 state, 로그인·권한, API 엔드포인트·메서드·페이로드·응답 처리, Recoil, 검색·필터·페이지네이션·검증·커뮤니티 기능을 보존한다.
- 기존 Props·콜백·ref와 이벤트 결과, 폼 submit 및 입력 name/value, 조건부 표시, 에러 분기, API 호출 시점, effect와 컴포넌트 생명주기를 유지한다. 기존 기능 이슈는 문서에 남긴다. 기능 변경이 필요하면 사용자에게 먼저 확인한다.
- 백엔드·DB·서버/배포 설정·환경 변수·기존 패키지와 빌드 환경을 유지한다. 현실적인 필요가 확인되기 전까지 의존성을 추가하지 않는다.

## 디자인과 코드

- Clear Glass & Editorial 콘셉트에 Glass Teal, Soft Sand, Cool Gray를 적용한다. 기존 사진과 앨범 커버, 제목의 계층과 여백으로 아티스트 콘텐츠를 강조한다. 그라데이션·블러·그림자·둥근 카드·장식적 배지·과한 히어로를 지양한다.
- `src/styles/index.css`가 스타일 진입점이다. styled-components에서 의미 색상, 타이포그래피, 4px 간격, 모서리·그림자·레이어·모션 토큰을 사용한다. 새 공통 UI는 기존 `src/common/`에서 역할을 찾아 확장한다. 동적 스타일에는 transient props를 사용한다.
- Mobile First로 작성하고 `src/styles/breakpoint.js`의 min-width 미디어쿼리를 사용한다. 320px 이상부터 콘텐츠·터치·키보드 탐색과 실제 오버플로 원인을 검증한다. 반응형 배치를 위해 기능 컴포넌트를 중복 마운트하지 않는다.
- 라이트가 기본이다. 다크와 시스템을 헤더에서 선택하며 문서 루트의 테마와 UI 전용 저장 키로 관리한다. 다크 색상은 의미 토큰으로 적용한다. 이미지 원본, 사용자 설정 색상, 기존 저장 HTML을 보존하고 입력·오버레이·외부 UI는 적용 범위를 검증한다.
- 새 JavaScript는 const와 화살표 함수를 우선 사용한다. 짧은 표현은 한 줄에 두고 논리 단위로 줄을 구분한다. 주변 코드에 맞춰 작성하며 무관한 포매팅과 파일 이동을 피한다. 시맨틱 요소, 포커스 표시, 입력 라벨, 대비, 모션 감소를 함께 검증한다.

## 작업과 검증

- Git 상태를 확인하고 `feature/ui-renewal`에서 작업한다. 기존 변경을 보존하고 단계별 diff로 보호 영역을 확인한다. 원격 반영·main 병합·배포·운영 데이터 쓰기는 사용자 승인 후에만 진행한다.
- 기준 빌드·린트와 변경 후 결과를 비교한다. 브라우저에서 라이트·다크·시스템, 모바일·태블릿·PC, 경로·동작을 검증한다. 테스트 계정이나 격리된 로컬 응답으로 기능을 검증하고 실제 확인 범위와 미검증 범위를 문서에 남긴다.
- 공통 Button은 small·medium·large를 사용한다. 모바일 주요 조작은 44px 목표를 유지하고 데스크톱에서 밀도를 높인다. 모바일 메뉴는 계정 요약, 검색, 주요 메뉴, 접이식 분류와 내부 스크롤로 구성한다.
- 결과는 [디자인 시스템](docs/ui-renewal/DESIGN_SYSTEM.md), [진행 상태](docs/ui-renewal/PROGRESS.md), [테스트 보고서](docs/ui-renewal/TEST_REPORT.md)에 기록한다.
