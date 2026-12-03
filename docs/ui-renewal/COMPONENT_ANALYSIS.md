# 공통 컴포넌트와 기존 UI

소스 경로는 저장소 루트 기준이다. 수치·스타일·마크업은 소스에서 확인했다. 화면 잘림, 키보드 조작, 대비와 시각적 일관성에 관한 영향은 브라우저 검증 전의 추정이다.

## 셸, 헤더 및 내비게이션

| 구성과 경로 | 현재 구현 | 변경 시 보존할 연결 |
| --- | --- | --- |
| `src/pages/BackGround/DefaultBackGround.jsx` → `src/components/layout/HomeLayout.jsx` | 배경 최소 1080px, 높이 100vh. 홈 레이아웃 1080px, 사이드바 200px, 본문 865px, 세로 간격 50px. 본문 Outlet을 홈·게시판·글·관리·푸터 문서가 공유한다. | RouterList의 공통 셸 마운트와 Outlet, 본문·전역 채팅의 상태 수명. 데스크톱과 모바일 UI가 같은 기능 컴포넌트를 중복 마운트하면 조회 횟수와 상태가 바뀔 수 있다. |
| `src/components/home/banner/{index.jsx,styles.js}` → `src/components/modal/notificationList/` | 1080×525px 배너 영역, Swiper 자동재생과 사용자 활성 배너, 상단 계정 링크와 읽지 않은 알림 수. | 기본·사용자 배너 순서, 슬라이드 클릭 홈 이동, 로그인 분기, 로그아웃 요청·캐시 제거·새로고침, 알림 목록 열기·읽음 처리·닫기와 유형별 목적지. |
| `src/components/home/{guestInfo,loginInfo,search,board,communityStatistic}/` | 게스트/회원 요약, 검색, 즐겨찾기와 그룹 내비게이션, 통계. 메뉴가 사이드바에 있으며 별도 헤더·모바일 메뉴는 라우트 셸에서 확인되지 않는다. | 회원/관리 권한·링크, 검색 입력과 Enter/클릭, 검색 쿼리, `BOARD_GROUPS`와 즐겨찾기 ID 매핑·사용자 변경 시 조회, 통계 요청. |
| `src/components/home/footer/`·`src/common/act/scrollToTop.jsx` | RouterList에서 HomeLayout과 형제 노드. 푸터는 기능·안내 링크를 열로 배치하고 pathname 변경 시 창을 부드럽게 상단으로 이동한다. | 내부·외부 링크 목적지, pathname 기반 스크롤. 본문만 스크롤하는 구조로 바꾸면 스크롤 대상을 다시 검토해야 한다. |
| `src/pages/BackGround/LoginBackGround.jsx` → `src/components/layout/{LoginLayout,SignupLayout}.jsx` | 인증 배경 최소 400px, 내부 패널 390px, 두 레이아웃 모두 100vh. OAuth 콜백은 배경만 이용한다. | 가입·로그인 Outlet, 단계 이동·유효성·타이머와 콜백 실행 시점. |
| `src/pages/BackGround/BoardBackGround.jsx` | 목록과 상세를 감싸는 Outlet 전용 경계. | 동적 경로와 보드 상세의 내비게이션 state. |

## 공통화 현황과 스타일 진단

| 항목 | 소스 증거와 영향 | 토큰·공통화 후보 |
| --- | --- | --- |
| 공통 프리미티브 | `src/common/basic/BasicComponent.js`의 HorizontalWrapper, VerticalWrapper, Text, LinkText, Image, Icon, Input, Contour, EmptyBox, DotLine, Video. 페이지별로 동명의 스타일 정의가 반복된다. | 텍스트 역할, 스택·인라인 간격, 구분선, 버튼·필드와 빈 상태. 기존 transient props 의미를 유지하며 이전한다. |
| 계정 표시 | `src/common/func/{UserProfile,UserProfile2}.jsx`는 각각 `user` 객체와 `userId/profileUrl` 입력을 받고 다른 사용자 프로필로 이동한다. | 아바타 크기, 원형 radius, 기본 이미지. 두 Props 계약과 프로필 이동을 유지한다. |
| 전역 색상과 서체 | `src/styles/index.css`에서 Pretendard CDN을 가져오고 중복 선언된 폰트 소스와 전 요소의 검은색을 적용한다. `home/banner/styles.js`의 기본 11px, 공통 Text 13px, `post/basicPost/styles.js` 댓글 입력의 14px/15px 중복이 있다. `#C6BC73`, `#F4F3E9`, `#E7E7E7`, `#878787` 등이 지역 스타일과 JSX에 반복된다. 테마 Provider와 색상 미디어쿼리는 확인되지 않았다. | 배경·표면·텍스트·보조 텍스트·테두리·브랜드·상태·포커스 역할, 글꼴 스택과 크기·굵기·줄높이. 회원의 닉네임 색상·배너 이미지처럼 사용자가 설정한 값은 별도 데이터다. |
| 간격·모서리 | `components/layout/HomeLayout.jsx`의 50px 섹션 간격, `components/home/banner/index.jsx`의 인라인 3/5/7px, `components/post/basicPost/styles.js`의 5/10/20px 모서리, `components/modal/notificationList/styles.js`의 5/8/10px 등 규칙이 분산된다. | 간격·거터·컨테이너 폭·구분선·radius·그림자·레이어·모션 스케일. |
| 고정 크기·반응형 | `components/home/{cheer,calendar,link}/styles.js`가 폭 275px의 3열을 구성한다. `components/board/freeboard/index.jsx`의 표 열 폭은 합계 823px, `components/post/basicPost/styles.js` 댓글 입력 750px, `components/modal/galleryUpload/styles.js` 패널 500px, `components/editor/editorComponent/styles.css`의 Quill 최소 높이 500px. `components/yureenote/albumList/styles.js` 1000/650px, `components/footer/faq/styles.js` 768px에 로컬 미디어쿼리가 있다. | 공통 셸, 유동 그리드·미디어, 모바일 목록·표·페이지네이션, 화면에 맞는 모달. 고정 부모 아래에서는 로컬 쿼리가 적용되어도 문서의 수평 오버플로가 남을 가능성이 있다. |
| 로딩·빈 상태·오류 | `src/common/skeleton/Skeleton.js`는 홈 요약·갤러리·글 상세 등에 쓰인다. `SkeletonPost.jsx`·`SkeletonComment.jsx`의 `@/styles/skeleton`은 현재 파일 목록에 없고 사용처를 확인하지 못했다. `components/search/index.jsx`는 텍스트 로딩과 빈 상태, `components/ranking/index.jsx`는 EmptyBox, `components/board/freeboard/index.jsx`는 비어 있는 catch, 인증은 alert를 사용한다. | 스켈레톤·빈 상태·오류·재시도 표현. 기존 성공·실패 분기와 호출 계약을 기준으로 상태별 패턴을 정리한다. |
| 접근성·모션 | `index.html`의 `lang="en"`과 한국어 콘텐츠, `home/board/styles.js`의 클릭 가능한 div, `home/search/style.js`의 클릭 이미지, `post/basicPost/styles.js`의 댓글 버튼 div와 `outline: none` 입력, `pages/wrong/WrongPage.jsx`의 alt 없는 이미지가 보인다. `components/footer/faq/{index.jsx,styles.js}`는 `aria-expanded`, `aria-controls`, `:focus-visible`을 사용한다. 배너 자동재생·스켈레톤·스크롤의 reduced-motion 분기는 확인되지 않았다. | 링크·버튼·라벨·대체 텍스트, 키보드 포커스와 모달 열기·복귀, 라이브 상태, 사용자 모션 설정. 터치 영역·명도 대비·키보드 도달 여부는 실행 검증이 필요하다. |

표의 `components/`, `pages/`, `common/` 경로는 모두 `src/` 아래다. 게시판 표·헤더·페이지네이션은 `src/components/board/{freeboard,artBoard,coverBoard}/`, 카드·타일은 `src/components/{home/gallery,board/galleryBoard,yureenote/albumList}/`에서 패턴을 비교할 수 있다.

## UI와 기능이 같은 파일에 있는 주요 경계

| 소스 경로 | 보존할 작업과 의존성 |
| --- | --- |
| `src/components/board/*/index.jsx`, `src/components/search/index.jsx`, `src/components/user/*/index.jsx` | 목록 조회 페이지 인덱스와 정렬, 조회 시점, API 응답 매핑, 행 클릭과 URL state. 신고·신청·문의 등 레이아웃이 유사한 목록도 모달과 권한 계약이 다르다. |
| `src/components/post/{basicPost,eventPost,announcementPost,galleryPost,postContent}/index.jsx`, `src/components/modal/{moreOption,moreOptionComment,postDelete}/index.jsx` | 상세·댓글·공감·이미지·신고/편집/삭제 옵션, DOMPurify 정책, 이동 state와 재조회 콜백. CSS 변경 시 Quill 저장 콘텐츠와 이미지 비율도 확인한다. 검색 결과의 강조 HTML은 `src/components/search/{titleSearch,contentSearch,commentSearch,gallerySearch,nicknameSearch}/`에서 별도 경로로 렌더링한다. |
| `src/components/editor/{postEditor,postUpdateEditor,announcementUpdateEditor,editorComponent}/index.jsx` | 보드 선택값, 공지·이벤트 등록 분기, 이벤트 방식별 입력, Quill 값·ref·툴바, 직렬화·검증·제출·성공 이동. |
| `src/components/board/{attendanceBoard,calendarBoard,pollBoard}/`, `src/components/{calendar,poll,modal}/` | 출석 검증과 사용자 역할, 일정 요청·처리·수정, 투표 상태별 액션과 결과 집계, 등록/닫기 후 콜백. |
| `src/components/{page,setting,manage,craftshop}/` | 본인/타인 구분, 설정 반영 시점, 관리 권한과 상태 변경, 제작·구매·아이템 사용·탈퇴의 확인/취소/실패 처리. |
| `src/components/chat/{floatingChatButton,chatModal,chatPage}/` | 트리거가 1080px 기준으로 resize 위치를 계산하고 패널은 360px 고정 폭을 사용한다. 모바일에서 버튼이나 패널이 잘릴 수 있다. 탭/방 상태, 메시지 이력, 전송·업로드, STOMP 구독·정리, resize 해제와 닫기 콜백을 보호한다. |
| `src/pages/auth/*/index.jsx`, `src/pages/callback/*/index.jsx` | 재전송 타이머, Recoil·이동 state, 요청 값, 콜백의 `code`와 네이버 `state`, 성공/실패 이동과 저장소 기록. |

모달 외형을 공통화할 때는 `src/components/modal/`의 배경 닫기, 파일 입력 ref, 닫기 후 갱신, 알림 팝오버와 전체 화면 뷰어의 서로 다른 동작을 유지한다. 화면별 우선순위와 구체적인 회귀 조건은 [페이지 인벤토리](PAGE_INVENTORY.md)와 [리뉴얼 계획](RENEWAL_PLAN.md)에 있다.
