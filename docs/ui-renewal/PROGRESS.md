# UI 리뉴얼 진행 상태

**Phase 4–7 완료. 승인된 Clear Glass & Editorial 방향을 적용했다.** 작업 브랜치는 `feature/ui-renewal`이다.

| 단계 | 결과 |
| --- | --- |
| Phase 1 | [프로젝트 분석](PROJECT_ANALYSIS.md), [페이지 인벤토리](PAGE_INVENTORY.md), [공통 UI 분석](COMPONENT_ANALYSIS.md), [리뉴얼 계획](RENEWAL_PLAN.md)을 사용했다. 정적 분석의 모바일 제약은 브라우저 비교로 확인했다. |
| Phase 2 | [AGENTS.md](../../AGENTS.md), `src/styles/`의 디자인 토큰, 공통 폼·버튼, 테마 초기화·선택, [디자인 시스템](DESIGN_SYSTEM.md)을 추가했다. |
| Phase 3 | 공통 헤더·메뉴·검색·푸터의 시범 및 홈 `/`, 자유 게시판 `/free`와 공유 구현 `/letter`, 앨범 `/yureenote/albums`를 구현했다. 실행 결과와 스크린샷은 [테스트 보고서](TEST_REPORT.md)에 있다. |

## 주요 결정과 기존 이슈

- 청록과 여백을 중심으로 홈의 기존 아티스트 사진을 살렸다. 모바일에는 공통 메뉴를 접이식 드로어로 배치했다. 현재 앱 경로에 있는 자유 게시판과 유리노트를 헤더의 바로가기로 연결했다.
- `src/components/layout/HomeLayout.jsx`, `src/components/home/banner/`, `src/pages/home/`, `src/components/board/freeboard/`, `src/components/yureenote/albumList/`가 주요 변경 지점이다. 라우터, API 모듈, Recoil, 기존 인증 훅, 패키지와 배포 설정은 그대로다.
- Phase 1 인벤토리의 타인 활동과 직접 게시글 진입 이슈, 기존 린트 진단은 후속 범위에 있다.

## Phase 4–7 완료 결과

| 단계 | 결과 |
| --- | --- |
| Phase 4 | `FormControls.js`, `NavigationControls.js`, `Dropdown.jsx`, `Modal.jsx`, `Toast.js`, `Skeleton.js`를 기준으로 공통 UI를 확장했다. 테마를 아이콘 팝오버로 바꾸고 버튼·푸터 밀도를 조정했다. |
| Phase 5 | 게시판, 글 상세·작성·수정, 검색, 프로필·활동, 랭킹·업적, 유리노트, 인증, 운영·상점, 서비스 문서에 공통 스타일을 적용했다. [페이지 인벤토리](PAGE_INVENTORY.md) |
| Phase 6 | 36px 아바타·빠른 메뉴·접이식 그룹이 있는 모바일 드로어, 모달 포커스 복원, 일반 게시판 행의 모바일 배치, 복합 표의 구간 스크롤을 적용했다. 출석·인벤토리·설정의 좁은 화면 넘침을 확인하고 수정했다. |
| Phase 7 | 빌드 통과. 기존 린트 오류는 남아 있고 새 진단은 없다. 60개 경로의 390px·1440px 확인과 주요 인터랙션을 완료했다. [검증 보고서와 화면 캡처](TEST_REPORT.md) |

다음 실제 환경 검증에서는 OAuth와 회원가입 완료, 운영 역할별 데이터 변경, 실시간 채팅, 실기기 및 스크린 리더를 확인할 수 있다. 검증 조건과 범위는 테스트 보고서에 기록했다. 원격 반영과 배포는 사용자 승인 범위에 있다.

## 계정·홈·테이블 추가 개선

| 범위 | 결과 |
| --- | --- |
| 계정 | `src/components/home/{loginInfo,guestInfo}/`에서 계정 요약과 바로가기를 개선했다. `src/components/layout/HomeLayout.jsx`의 데스크톱 사이드바와 모바일 드로어가 공유한다. |
| 홈 | `src/pages/home/`을 기존 아티스트 사진, 공지·피드, 일정·응원, 갤러리와 음악 중심으로 구성했다. 기존 위젯의 데이터 조회와 회원 조건을 유지했다. |
| 테이블 | 공통 표 36개와 모바일 대응 규칙을 적용했다. 이전 최신 글 표는 목록으로 바꿨다. [테이블 인벤토리](TABLE_INVENTORY.md) |
| 검증 | 브라우저 화면, 기능 회귀, 빌드 결과와 실제 환경에서 확인할 항목을 [검증 보고서](TEST_REPORT.md)에 기록했다. |

## 공개 전 UI/UX 전수 검수

출석·일정 요청·댓글 폼, 갤러리·상점·인벤토리와 앨범 이미지, 홈 최신 글·일정·응원, 사이드바 게시판 메뉴와 공통 헤더를 점검했다. 브라우저에서 발견한 프로필 밀도와 확인 대화상자도 개선했다. 경로별 확인 범위, 비교 캡처와 기존 이슈는 [UI/UX 전수 검수](UI_AUDIT.md)에 기록한다.

## 인증 초기화와 쿠키 갱신

앱의 인증 초기화, 공유 Recoil 사용자 정보, Axios의 단일 쿠키 갱신과 요청 재시도를 적용했다. 기존 UI 검수 이후의 변경과 로컬 브라우저 요청 수는 [검증 보고서](TEST_REPORT.md#인증-초기화와-쿠키-재발급)에 기록한다.
