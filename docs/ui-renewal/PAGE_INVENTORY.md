# 페이지 인벤토리

## 집계 기준

- `src/RouterList.jsx`와 `src/pages/` 기준 고유 라우트 화면 컴포넌트 **26개**. `path` 선언 41개 중 레이아웃·Outlet용 부모 6개를 제외하면 말단 선언 35개이며, 중복 `/user/:subPath` 한 건을 합치면 **34개 라우트 패턴**이다.
- 게시판 키, 활동 탭, 작성·수정 종류를 코드 분기별로 펼치면 **81개 경로 형태**다. 인증 9, 홈 1, 게시판 목록 20·상세 20, 에디터 3, 프로필 2·활동 8, 공방·상점·인벤토리 3, 기타 5, 유리노트 3, 푸터 문서 6, 공통 오류 1이다. ID별 데이터와 쿼리 상태는 합쳤다. 정적 라우트가 우선되는 예약 경로와 아래의 기존 연결 이슈가 있으므로 이 수는 정상 동작 검증 수가 아니다.
- 표의 경로는 `src/` 기준이다. 디렉터리로 표기한 화면 파일은 해당 디렉터리의 `index.jsx`, API 약칭은 `src/apis/<이름>.js`다. **공통 셸**은 1080px 배경·헤더·사이드바·푸터·채팅을 포함하고, **게시판 셸**은 여기에 `pages/BackGround/BoardBackGround.jsx` Outlet을 거친다. **인증 셸**은 400px 최소 배경과 390px 내부 인증 패널이다. 공통 셸과 인증 셸은 모바일 대응을 확인하지 못했다. 로컬 미디어쿼리는 따로 표시했다. 화면 영향은 정적 추정이다.
- 난이도는 기능 결합도와 변형 수 기준의 낮음·중간·높음이다. 우선순위는 P1 공통 패턴·핵심 탐색, P2 주요 사용자 작업, P3 운영·안내·마감 순서다.

## Phase 3 적용 상태

| 경로와 유형 | 변경 범위 | 반응형·테마·회귀 상태 |
| --- | --- | --- |
| 홈 `/` | 헤더·기존 배너·공지/최신 글·요약 위젯 배치 | Mobile First와 라이트·다크. 격리된 브라우저에서 화면·탐색 확인 |
| 자유 게시판 `/free`, 편지 `/letter` | 공유 목록, 제목·메타데이터·페이지네이션·상태 UI | 모바일 목록과 데스크톱 표, 라이트·다크. 목록 요청·쿼리·상세 이동 검증 범위는 테스트 보고서 참조 |
| 유리노트 앨범 `/yureenote/albums` | 썸네일·유형·앨범명 필터, 로딩·빈 결과·오류 표시 | 2열에서 3열로 확장, 라이트·다크. 앨범 유형·검색어·앨범 선택 확인 |
| 그 외 인벤토리 경로 | 공통 셸 사용 라우트에는 새 헤더·메뉴 적용. 페이지 본문은 기존 스타일 유지 | 화면별 반응형·테마 확장과 기능 회귀는 후속 단계 |

## Phase 4–6 적용 범위

| 페이지 유형 | 적용 패턴 | 검증 상태 |
| --- | --- | --- |
| 홈과 공통 셸 | 헤더 테마 팝오버, 토큰과 밀도, 모바일 드로어·내부 스크롤, 축소한 푸터 | 브라우저에서 회원/비회원 및 화면별 확인 범위는 [검증 보고서](TEST_REPORT.md)에 정리 |
| 일반 게시판 `/new`·`/popular`·`/free` 등 | `components/board/listStyles.js` 및 공통 페이지네이션, 모바일 제목과 메타데이터 분리 | 기존 페이지 쿼리·정렬·상세 이동 정보 보존 |
| 갤러리·공지·이벤트·출석·문의·신청·캘린더·투표 | 공통 토큰과 입력, 가로 스크롤 표, 공유 모달과 상태 | 역할별 실제 쓰기 흐름은 별도 환경이 필요 |
| 글 상세·작성/수정, 유리노트 | 읽기 폭·이미지와 Quill, 앨범·트랙·크레딧, 옵션과 편집 폼 | 트랙 진입과 상세 이동 등 시범 경로의 결과는 검증 보고서 참조 |
| 검색·랭킹·업적·프로필·활동 | 폼·필터·탭·페이지네이션·표와 차트 테마 | Phase 1에서 기록된 타인 활동 분기는 유지 |
| 인증·설정·관리·공방·상점·인벤토리·안내 | 반응형 폭, 공통 폼·표·모달, 적정 읽기 폭과 토큰 | 실제 인증 공급자·운영 계정·상거래 쓰기 흐름은 별도 환경이 필요 |

## 계정·홈·테이블 추가 개선

- 홈 `/`과 공통 셸의 계정 영역을 재구성했다. 홈은 아티스트 사진, 공지, 커뮤니티 피드, 갤러리, 음악, 참여 순으로 콘텐츠를 탐색할 수 있다.
- 게시판, 프로필 활동, 관련 글, 운영, 가이드, 캘린더, 유리노트, 공방의 표 위치와 반응형 전략은 [테이블 인벤토리](TABLE_INVENTORY.md)에 정리했다.

## 공개 전 UI/UX 검수

- 81개 경로 형태의 검수 범위와 화면별 개선 기록은 [UI/UX 전수 검수](UI_AUDIT.md)에 있다. 글 유형과 활동 경로는 같은 화면 구현을 공유한다.
- 출석·일정 요청·댓글 입력, 갤러리와 상점·인벤토리 그리드, 홈과 사이드바, 프로필과 인증 상태를 후속 개선했다.

아래 페이지별 표는 Phase 1의 기존 화면 기준이다. 시범의 검증 조건과 미검증 범위는 [TEST_REPORT.md](TEST_REPORT.md)에 있다.

## 홈과 인증

| 페이지·경로 | 소스·재사용 UI | 기능과 API·상태 | 레이아웃·UI 이슈 | 난이도 / 우선 및 주의 |
| --- | --- | --- | --- | --- |
| 홈 `/` | `pages/home/`, `components/home/`의 요약 위젯, BC 래퍼, SkeletonItem, InProgressPoll | 공지·응원·일정·외부 링크·확성기·최신 글·미해결 문의·갤러리·투표·랭킹·유튜브. API announcement, cheer, calendar, exposurePost, post, qna, gallery, poll, ranking. 사용자 상태로 투표 노출 | 공통 셸. 275px 위젯 3열과 표가 좁은 화면에 불리 | 높음 / P1. 위젯별 조회·목적지, 로그인별 노출 유지 |
| 로그인 시작 `/auth/login` | `pages/auth/login/`, LoginLayout | 카카오·네이버·구글 공급자 이동, 이메일 로그인·가입 이동. 공급자 환경 설정 사용 | 인증 셸. 고정 패널, 공급자 버튼 밀도 확인 필요 | 중간 / P2. 공급자 redirect 및 가입·복구 진입 보존 |
| 이메일 로그인 `/auth/login/email` | `pages/auth/emailLogin/`, LoginLayout | authentication, 이메일·비밀번호 로컬 상태, 사용자 캐시 | 인증 셸. 필드와 오류·비활성 표시 점검 | 높음 / P2. 검증·성공 이동·비밀번호 재설정 링크 유지 |
| 가입 이메일 인증 `/auth/signup/email/verify` | `pages/auth/emailVerify/`, SignupLayout | authentication, signupState, 코드·재발송 타이머, 양식 이동 state | 인증 셸. 좁은 폭에서 이메일·전송 버튼 한 줄과 alert 의존 | 높음 / P2. 인증 목적·코드 길이·타이머·state 유지 |
| 가입 양식 `/auth/signup/form` | `pages/auth/signupForm/`, SignupLayout | authentication, signupState, location.state, 프로필 파일 ref와 검증 | 인증 셸. 세로 입력·이미지 선택의 스크롤·포커스 점검 | 높음 / P2. 직접 진입 조건, 검증 및 파일 제출 계약 유지 |
| 비밀번호 재설정 인증 `/auth/login/email/verify` | `pages/auth/emailVerifyPassword/`, LoginLayout | authentication, signupState, 재발송 타이머와 코드 | 인증 셸. 가입 인증과 UI 중복, alert 의존 | 높음 / P2. 가입과 다른 인증 목적 및 목적지 유지 |
| 비밀번호 재설정 `/auth/login/reset-password` | `pages/auth/resetPassword/`, LoginLayout | authentication, signupState의 이메일, 비밀번호 형식·일치 검증 | 인증 셸. 오류·검증 표시가 입력에서 떨어질 가능성 | 높음 / P2. 검증과 성공 후 로그인 이동 유지 |
| 네이버 콜백 `/auth/callback-naver` | `pages/callback/naverCallback/` | authentication, URL code·state, localStorage, 이동 effect | 인증 배경만 사용. 대기 화면은 빈 div | 높음 / P2. state 전달, 성공·실패 이동 보존 |
| 구글 콜백 `/auth/callback-google` | `pages/callback/googleCallback/` | authentication, URL code, localStorage, 이동 effect | 인증 배경만 사용. 빈 대기 화면 | 높음 / P2. 공급자별 요청·이동 보존 |
| 카카오 콜백 `/auth/callback-kakao` | `pages/callback/kakaoCallback/` | authentication, URL code, localStorage, 이동 effect | 인증 배경만 사용. 빈 대기 화면 | 높음 / P2. AUTH_014 로그인 복귀 분기 보존 |

## 게시판 목록 20종

공통 진입 파일은 `pages/posts/index.jsx`이고 각 행의 구현은 `components/board/` 아래다. 모두 게시판 셸이다. 일반 글 목록 패턴은 게시판 제목·설명, 표, 페이지네이션, 행의 상세·프로필 이동을 재사용할 후보다. P1은 자유 게시판에서 패턴을 검증한 뒤 나머지 행에 적용한다.

| 페이지·경로 | 구현·재사용 UI | 기능과 API·상태 | UI 이슈 | 난이도 / 우선 및 주의 |
| --- | --- | --- | --- | --- |
| 최신 글 `/new`, 인기 글 `/popular` | `newBoard/`, `popularBoard/`, 지역 목록 표 | post, page 및 목록별 기준 | 고정 열과 페이지 버튼 밀도 | 중간 / P1. 각 피드 기준과 상세 이동 state 유지 |
| 자유 게시판 `/free`, 편지 `/letter` | 두 경로 모두 `freeboard/`, 지역 목록 표 | post, BOARD_BY_PATH, page | 고정 823px 열 폭, 클릭 셀, 오류 표현 부재 | 중간 / P1. 경로별 게시판 ID·표시명과 페이지·정렬 state 유지 |
| 팬아트 `/art`, 커버 `/cover`, 최애곡 `/favorite`, 미발매곡 `/unreleased`, 공연 `/concert`, 굿즈 `/goods`, 건의 `/suggestion` | 각각 `artBoard/`, `coverBoard/`, `favoriteBoard/`, `unreleasedBoard/`, `concertBoard/`, `goodsBoard/`, `suggestionBoard/`, 지역 목록 표 | post, BOARD_BY_PATH, page | 유사 표·스타일 반복, 긴 제목·테이블 오버플로 가능성 | 중간 / P1. 각 boardId·목록 상태와 페이지 번호 변환 유지 |
| 출석 `/attendance` | `attendanceBoard/`, UserProfileImage2 | attendance, 사용자, 출석 문구·검증·현황·목록 | 735px 입력, 목록과 인라인 조작 | 높음 / P2. 역할·최소 길이·출석 갱신 유지 |
| 갤러리 `/gallery` | `galleryBoard/`, BC, SkeletonItem, GalleryUpload | gallery·tag, 태그 검색·정렬·페이지·업로드 모달 | 그리드와 태그 필터의 좁은 폭, 고정 업로드 패널 | 높음 / P1. page/sort/name, 이미지·태그 입력과 모달 반영 보존 |
| 공지 `/announcement`, 이벤트 `/event` | `announcementBoard/`, `eventBoard/`, 목록 표 | 각각 announcement·event, page | 고정 필드와 긴 행 가독성 | 중간 / P1. 도메인별 ID와 상세 목적지 유지 |
| 캘린더 `/calendar` | `calendarBoard/`, CalendarComponent, CalendarRequest, CalendarUpload·CalendarList | calendar, 달력·요청과 권한별 관리 액션 | 달력 그리드와 복수 모달의 좁은 폭 | 높음 / P2. 날짜·선택 항목·권한·모달 흐름 유지 |
| 투표 `/poll` | `pollBoard/`, 상태별 `components/poll/`, BC, PollUpload | poll, 진행·종료·완료·취소 화면과 역할 | 상태별 카드 반복, 등록 버튼과 집계 모달 배치 | 높음 / P2. 투표 상태·집계·권한 및 요청 보존 |
| 문의 `/qna` | `qnaBoard/`, QuestionUpload·AnswerModal, FAQ 링크 | qna, 로그인 조건·상태 필터·선택·닫기 후 조회 | 상태 색상 분산, 표·필터·모달 | 높음 / P2. 상태와 역할·답변·FAQ 이동 유지 |
| 신고 `/complaint` | `complaintBoard/`, ComplaintUpload·ComplaintProcess | complaint, page, 작성자·운영자, 처리 모달 | 긴 상태 표와 고정 모달 | 높음 / P2. 열람·처리 분기와 새로고침 보존 |
| 정회원 신청 `/apply` | `applyBoard/`, ApplyUpload·ApplyConfirm | apply, page, 신청/승인과 사용자 역할 | 긴 상태 표와 고정 모달 | 높음 / P2. 신청·확인 역할과 닫기 후 조회 유지 |

## 글 상세와 작성

| 페이지·경로 | 소스·재사용 UI | 기능과 API·상태 | 레이아웃·UI 이슈 | 난이도 / 우선 및 주의 |
| --- | --- | --- | --- | --- |
| 일반 상세 `/<게시판 키>/:postId` 17종. 위 목록 키 중 gallery·announcement·event를 제외한 모든 키 | `pages/post/`, `components/post/basicPost/`, PostContent, UserProfileImage2, SkeletonItem, MoreOption·MoreOptionComment | post·comment·empathy·user, 로그인, location.state, 공감·댓글·추천 글 | 게시판 셸. 750px 댓글 입력, 댓글 등록 div와 포커스 표시 | 높음 / P2. 추천 조회와 상세 진입 state, 작성자·권한, 댓글·공감·본문 정제 유지 |
| 갤러리 상세 `/gallery/:postId` | `pages/post/`, `components/post/galleryPost/`, BC, UserProfileImage2, MoreOption | gallery, 이미지·태그·작성자/옵션, 히스토리 뒤로 | 게시판 셸. 이미지 비율 및 태그 긴 줄 확인 필요 | 중간 / P2. 태그 검색·뒤로·옵션 보존 |
| 공지 상세 `/announcement/:postId` | `pages/post/`, `components/post/announcementPost/`, PostContent, SkeletonItem, UserProfileImage2, MoreOption | announcement, 상세 조회·관리 옵션 | 게시판 셸. 본문 미디어·오류 상태 점검 | 중간 / P2. 관리 권한·본문 호환·공지 ID 유지 |
| 이벤트 상세 `/event/:postId` | `pages/post/`, `components/post/eventPost/`, PostContent, SkeletonItem, UserProfileImage2, MoreOption·ImageFullScreen | event·eventComment, 참여 방식·댓글·이미지·관리 옵션 | 게시판 셸. 댓글·본문 미디어·뷰어가 좁은 폭에서 복합 배치 | 높음 / P2. 참여 조건·검증·첨부 및 역할 유지 |
| 새 글 `/write/post` | `pages/editor/`, `components/editor/postEditor/`, EditorComponent, BC | post·announcement·event, 게시판 선택, 역할·이벤트 방식별 분기 | 공통 셸. Quill 툴바·최소 높이·조건부 필드 밀도 | 높음 / P2. 보드 값·검증·제출 데이터·성공 이동 보존 |
| 글 수정 `/edit/post/:postId` | `pages/updateEditor/`, `components/editor/postUpdateEditor/`, EditorComponent | post, 기존 값·수정·역할별 입력 | 공통 셸. Quill·로드 표시 확인 필요 | 높음 / P2. 기존 본문·초깃값과 업데이트 경로 유지 |
| 공지 수정 `/edit/announcement/:postId` | `pages/updateEditor/`, `components/editor/announcementUpdateEditor/`, EditorComponent, BC | announcement, 기존 공지와 변경 폼 | 공통 셸. 에디터와 메타 필드 배치 밀도 | 높음 / P2. 공지 식별자·필드·저장 후 이동 유지 |

## 프로필, 활동과 커뮤니티 도구

이 표의 화면은 공통 셸을 사용한다. `posts`·`comments`·`empathized`·`images`는 각각 게시글·댓글·공감 글·이미지 화면이다.

| 페이지·경로 | 소스·재사용 UI | 기능과 API·상태 | UI 이슈 | 난이도 / 우선 및 주의 |
| --- | --- | --- | --- | --- |
| 내 프로필 `/mypage` | `pages/my/`, `components/page/myPage/`, Information·ParentGraph·ParentRecord, 이미지·편집 모달 | user, 출석·응원·포인트 등 그래프 API, 캐시·프로필·활동 집계 | 프로필 요약·차트·활동 링크의 폭과 높이 검증 | 높음 / P2. 편집 후 조회·활동 동기화와 본인 권한 |
| 다른 회원 프로필 `/users/:userId` | `pages/user/`, `components/page/userPage/`, Information·ParentGraph·ParentRecord | user 및 공유 그래프 API, userId·캐시 | 내 프로필과 유사한 복합 레이아웃, 차트 축/라벨 | 높음 / P2. 본인으로 판정되면 내 프로필로 이동하는 조건 유지 |
| 내 활동 4종 `/mypage/{posts,comments,empathized,images}` | `pages/activity/`, `components/user/{MyPosts,MyComments,MyEmpathizedPosts,MyImages}/` | user, page, 활동 종류별 목록과 상세 이동 | 표·이미지 목록 반복, 행과 페이지 이동 밀도 | 중간 / P2. 경로·페이지 번호·이동 state 유지 |
| 다른 회원 활동 4종 `/users/:userId/{posts,comments,empathized,images}` | `pages/activity/`, 의도된 구현 `components/user/{UserPosts,UserComments,UserEmpathizedPosts,UserImages}/`, 현재 라우트는 My 분기 | user, page, 대상 회원 ID 계약 | 내 활동과 유사한 표·그리드, 본인/타인 연결 문제 | 높음 / P2. 아래 기존 동작 기록을 기준으로 별도 확인 |
| 설정 `/setting` | `pages/setting/`, `components/setting/`, BannerSetting·BoardSetting·NicknameSetting·AccountSetting, 탈퇴 모달 | user 캐시, userBannerSetting·userBoardSetting·userNicknameSetting·inventory, 탈퇴. 알림·채팅 설명 섹션 | 배너 2열, 섹션과 실제 조작의 시각 구분 | 높음 / P2. 사용자별 설정과 저장/새로고침·탈퇴 조건 유지 |
| 관리 `/manage` | `pages/manage/`, `components/manage/`, Manager·Admin·Notification, 아바타 | manager·admin·notification, 사용자 역할·상태·자산·알림 | 넓은 운영 표, 촘촘한 상태 변경 버튼 | 높음 / P3. 역할·계정 변경·관리 액션과 접근 상태 보존 |
| 통합 검색 `/search` | `pages/search/`, `components/search/` 및 닉네임·제목·내용·댓글·갤러리 뷰, BC·EmptyBox | search, type/keyword/sort/direction/page/size, 강조 HTML | 필터·목록 밀도, 로딩/빈 결과 형태 | 중간 / P1. 쿼리·페이지·검색 유형 및 강조와 목적지 보존 |
| 랭킹 `/ranking` | `pages/ranking/`, `components/ranking/`, BC·EmptyBox | ranking, RANKINGS, 선택 탭·밑줄 ref, 프로필 이동 | 탭·랭커 배치와 긴 닉네임 | 중간 / P2. 탭 식별자와 데이터 매핑 유지 |
| 업적 `/user/achievement` | `pages/achievement/`, `components/achievement/`, BC·EmptyBox | achievement·user, 분류 탭·업적 갱신·보상 아이콘 | 탭·카드 열과 상태 표시 | 중간 / P2. 업적 종류·보상·갱신 유지 |
| 유리공방 `/user/craftshop` | `pages/craftshop/`, `components/craftshop/craft/` | user·glass, 보유 자원·변환·로그 페이지 | 로그 표, 인라인 상태 색상 | 높음 / P2. 변환 조건·수량·이력 및 갱신 유지 |
| 유리상점 `/user/shop` | `pages/craftshop/`, `components/craftshop/shop/`, ShopItemBuy | shop·user, 상품·잔액·구매 확인 | 상품 카드와 구매 패널의 폭 | 높음 / P2. 선택 상품·요청·재조회 유지 |
| 인벤토리 `/user/inventory` | `pages/craftshop/`, `components/craftshop/inventory/`, InventoryItemUse·ImageFullScreen·EmptyBox | inventory와 사용 모달, 아이템 종류·선택·사용 | 고정 이미지 슬롯과 확인 패널 | 높음 / P2. 아이템 사용 가능 여부와 닫기 후 갱신 보존 |

## 유리노트, 안내와 오류

| 페이지·경로 | 소스·재사용 UI | 기능과 API·상태 | 레이아웃·UI 이슈 | 난이도 / 우선 및 주의 |
| --- | --- | --- | --- | --- |
| 앨범 목록 `/yureenote/albums` | `pages/yureenote/`, `components/yureenote/albumList/`, BC·EmptyBox | album, 유형·키워드 필터와 앨범 이동 | 공통 셸. 그리드 1000/650px 쿼리만 별도 적용 | 중간 / P2. 필터·앨범 ID·빈 상태 유지 |
| 앨범의 곡 목록 `/yureenote/albums/:albumId` | `pages/yureenote/`, `components/yureenote/songList/`, BC | album·song, 소개 펼침·트랙 목록·곡 이동 | 공통 셸. 고정 열과 앨범 이미지 | 중간 / P2. 트랙 순서·소개·앨범/곡 링크 유지 |
| 곡 상세 `/yureenote/albums/:albumId/songs/:songId` | `pages/yureenote/`, `components/yureenote/songDetail/`, BC | song, 앨범/곡 ID, 로딩·곡 정보 표시 | 공통 셸. 고정 메타데이터 열·긴 텍스트 | 중간 / P2. ID·로딩·뒤로 경로와 곡 데이터 표시 보존 |
| 이용약관 `/terms`, 이용가이드 `/guide`, 개인정보 `/policy`, 책임 고지 `/disclaimer`, 소개 `/about` | `pages/footerPage/`, 각각 `components/footer/{terms,guide,policy,disclaimer,about}/`의 로컬 문서 스타일 | 정적 콘텐츠, pathname 분기, 본문 링크 | 공통 셸. 장문 문서 서체·행 길이·제목 계층 점검 | 낮음 / P3. 문구·링크·문서 경로 유지 |
| FAQ `/faq` | `pages/footerPage/`, `components/footer/faq/` 아코디언 | 정적 질문·답변, 카테고리별 항목과 펼침 상태 | 공통 셸. 일부 768px 로컬 미디어쿼리 | 중간 / P3. 열림 조건·ARIA 상태·링크 보존 |
| 없는 페이지 또는 글 `*` 및 내부 fallback | `pages/wrong/WrongPage.jsx`, BC Text | 타입별 안내 문구와 정적 404 이미지 | 전역에서는 독립, 내부 fallback은 호출자 셸. 이미지 alt와 단위 없는 텍스트 크기 지정 확인 | 낮음 / P3. 경로 fallback과 type별 메시지 유지 |

## 라우팅 회귀 기준에 남길 사항

- `/user/:subPath`가 두 번 선언된 상태다. `/user/achievement`와 유리노트·검색처럼 정적인 경로는 범용 동적 게시판과 구분해야 한다.
- `pages/posts/index.jsx`에서 `LetterBoard` 별칭은 `components/board/freeboard`를 가져온다. 별도 `letterBoard/` 소스가 있으나 이 분기에는 연결되지 않으며, 실제 보드 데이터는 `subPath`로 선택된다.
- `pages/activity/index.jsx`는 `userId`를 prop에서 읽는데 두 라우트 모두 `<Activity />`를 사용한다. 소스상 타인 활동 경로도 My 분기에 들어간다. 잘못된 활동 키가 타는 `WrongPage` 분기에 import가 없다.
- `components/post/basicPost/index.jsx`의 추천 목록은 `location.state`를 가정한다. 직접 링크, 새 탭, 새로고침과 글 작성 직후 진입의 기준 동작을 별도로 확인해야 한다. 일반 상세의 특수 게시판 키 일부는 목록에서 일반 글 상세로 진입할 UI가 없어도 RouterList와 분기상 매칭된다.
- `pages/auth/emailVerify/index.jsx`의 오류 분기에 `/login/email` 이동이 있고 선언된 이메일 로그인은 `/auth/login/email`이다. /auth 및 /auth/signup 부모 경로에는 빈 자식 화면이 정의되어 있지 않다. 경로 변경은 기존 동작 판정 후 별도 작업으로 다룬다.
