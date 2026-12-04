# UI/UX 전수 검수

## 검수 기준

라우터와 페이지 인벤토리의 26개 화면 컴포넌트, 34개 말단 라우트 패턴, 81개 경로 형태를 기준으로 검수한다. 글 유형, 회원 활동 탭, 인증 분기와 공통 UI는 [페이지 인벤토리](PAGE_INVENTORY.md)에 연결한다. 운영 데이터 대신 Chrome에서 루프백 테스트 응답을 사용한다.

## 개선 내역

| 영역 | 원인과 개선 | 수정 파일 |
| --- | --- | --- |
| 출석 | 폭이 지정되지 않은 중첩 Flex 행에서 입력이 고유 너비로 줄었다. 모바일 한 열, 태블릿 이상 입력과 버튼 두 열, 공통 입력·버튼으로 구성했다. | `src/components/board/attendanceBoard/{index.jsx,styles.js}` |
| 갤러리와 이미지 목록 | 게시판은 4열에 200px 타일을 배치했고 상점·인벤토리는 194px 고정 카드가 남는 폭을 채우지 못했다. 열 길이가 콘텐츠 너비에 따라 변하고 마지막 행이 기존 열 폭을 유지하도록 구성했다. 이미지 실패와 빈 상태를 표시하고 제목·닉네임은 줄바꿈한다. 앨범과 홈 갤러리에도 이미지 상태 UI를 사용한다. | `src/common/basic/MediaGrid.jsx`, `src/components/board/galleryBoard/`, `src/components/craftshop/{shop,inventory}/`, `src/components/user/{MyImages,UserImages}/`, `src/components/{home/gallery,yureenote/albumList,achievement}/` |
| 갤러리 상세·검색 | 상세에 800px 최소 높이와 본문 50% 폭을 지정해 휴대폰에서 좁은 텍스트 영역이 생겼다. 읽기 폭과 실제 콘텐츠 높이를 사용한다. 검색은 사진과 텍스트 열을 분리해 긴 제목을 줄바꿈한다. | `src/components/post/galleryPost/styles.js`, `src/components/search/gallerySearch/styles.js` |
| 홈 | 최신 글과 일정·응원이 한 행의 높이를 공유했다. 최신 글이 0~2개면 최신 글은 한 줄 전체 너비를 쓰고 일정과 응원이 다음 행에 놓인다. 최신 글 행과 스켈레톤을 줄이고 빈 결과·조회 실패를 표시한다. 일정 날짜·D-day·제목을 분리했고 응원 합계와 버튼을 중립 표면 위에 배치했다. | `src/pages/home/styles.js`, `src/components/home/{latest,calendar,cheer}/` |
| 공통 네비게이션 | 반복되는 게시판 아이콘과 공간을 제거하고, 즐겨찾기·주요 게시판과 기존 분류에 공통 들여쓰기·선택 강조를 적용했다. 모바일은 기존 접이식 분류와 내부 스크롤을 사용한다. 긴 닉네임은 헤더에서 한 줄, 계정 상세에서는 줄바꿈으로 표시한다. | `src/components/home/{board,banner}/` |
| 일정 요청·댓글 | 출석과 같은 고유 폭 문제에 더해 댓글 수정에 고정 700px을 사용했다. 공통 `FormRow`와 `TextArea`로 입력과 동작을 배치하고, 댓글 수정은 자신이 속한 열 너비를 사용한다. | `src/common/basic/FormControls.js`, `src/components/calendar/calendarRequest/`, `src/components/post/{basicPost,eventPost}/` |
| 상점 조작·확인 | 포함 여부를 작은 이미지로 조작했고 정렬은 텍스트 클릭에 의존했다. 라벨이 있는 체크박스, 토큰을 쓰는 정렬 버튼과 선택 표시를 적용했다. 상품 구매·아이템 사용 대화상자는 공통 액션 행과 토큰을 쓰고 대상 목록은 패널 안에서 스크롤한다. | `src/common/basic/{FormControls.js,Modal.jsx}`, `src/components/craftshop/shop/`, `src/components/modal/{shopItemBuy,inventoryItemUse}/` |
| 프로필 | 큰 아바타·단일 열의 높은 활동 카드 때문에 데이터가 화면 아래로 밀렸다. 프로필 정보와 활동을 넓은 화면에서 두 열로 두고 활동 건수를 정렬한 버튼 목록으로 바꿨다. | `src/components/page/{information,myPage,userPage,parentRecord}/` |
| 투표 섹션 | 상태별 섹션의 50px 고정 간격을 기존 간격 토큰으로 줄이고, 등록 버튼은 공통 크기를 사용한다. | `src/components/board/pollBoard/` |
| 인증·운영 상태 | 콜백의 빈 화면에 요청 확인 상태를 제공하고, 비회원이 관리 경로를 직접 열었을 때 발생하던 빈 객체 참조 대신 로그인 안내를 표시한다. | `src/pages/{callback,manage}/` |

보호 기준은 API 모듈, 요청 인수, 응답 처리, 라우팅과 이동 상태, Recoil, 권한 규칙, 데이터 변경 이벤트와 기존 검증 함수를 기준으로 확인한다.

## 브라우저 확인 범위

로컬 Vite와 루프백 응답에서 81개 경로의 기본 화면을 열었다. 라이트 390·1440px, 다크 390·768·1440px 조합을 총 405회 측정했다. 이 범위에서 페이지 전체 가로 넘침, 라우트 오류, 브라우저 실행 예외는 발생하지 않았다. 로컬 응답을 사용하므로 이 결과는 운영 계정이나 데이터와의 통합 검증을 포함하지 않는다.

| 경로 유형 | 수 | 확인 내용 |
| --- | ---: | --- |
| 홈·인증 | 10 | 홈과 로그인·가입·복구·콜백 9개 경로. 가입 폼은 기존 진입 상태를 주입했고 콜백 화면은 공급자 연결 없이 확인했다. |
| 게시판과 글 상세 | 40 | 20개 게시판 및 상세 경로. 일반 상세는 공통 글 응답과 정상적인 목록 이동 상태를 주입했고, 갤러리·공지·이벤트 상세에 별도 응답을 사용했다. |
| 에디터 | 3 | 글 작성·글 수정·공지 수정 화면과 입력 영역 |
| 프로필·활동 | 10 | 본인·타인 프로필과 게시글·댓글·공감 글·이미지 각 네 경로. 타인 활동 경로의 기존 My 분기는 인벤토리에 기록했다. |
| 커뮤니티 도구 | 8 | 공방·상점·인벤토리·업적·설정·관리·검색·랭킹 |
| 유리노트·안내·오류 | 10 | 앨범·트랙·곡 상세 3개, 문서 6개, 공통 404 |

### 수정 전후 캡처

| 화면 | 수정 전 | 수정 후 |
| --- | --- | --- |
| 출석 | [1440px](screenshots/audit/before-attendance-1440.jpg) | [1440px](screenshots/audit/after-attendance-1440.jpg) · [390px](screenshots/audit/after-attendance-390.jpg) |
| 갤러리 | [390px 라이트](screenshots/audit/before-gallery-390.jpg) | [390px 다크, 긴 레이블·이미지 실패](screenshots/audit/after-gallery-12-390-dark.jpg) |
| 상점 | [390px 라이트](screenshots/audit/before-shop-390.jpg) | [390px 다크](screenshots/audit/after-shop-12-390-dark.jpg) |
| 홈, 글 1개 | [1440px](screenshots/audit/before-home-1440.jpg) | [1440px](screenshots/audit/after-home-1-1440.jpg) · [390px 다크](screenshots/audit/after-home-1-390-dark.jpg) |
| 댓글 수정 | | [390px 수정 양식](screenshots/audit/after-comment-390.jpg) |
| 프로필·메뉴 | | [프로필 1440px 다크](screenshots/audit/matrix-profile-1440-dark.jpg) · [모바일 게시판 메뉴](screenshots/audit/after-drawer-390.jpg) |

## 집중 검증 결과

- 홈·출석·갤러리·상점·인벤토리·내 이미지·캘린더·글 상세·앨범은 320·360·390·430·768·1024·1280·1440·1920px에서 두 테마로 추가 확인했다. 데이터와 인터랙션 검사를 포함한 188회 측정에서 문서 가로 넘침과 실행 오류는 발생하지 않았다. 수정 전 갤러리는 390px 브라우저에서 문서 표시 폭 375px에 스크롤 폭 865px로 재현됐다.
- 홈·갤러리·상점에서 0·1·3·12개 응답을, 홈 최신 글과 갤러리에서 지연·조회 실패를 확인했다. 테스트 사진의 종횡비와 이미지 실패, 긴 제목·닉네임도 포함했다.
- 실제 테마 선택과 시스템 설정 변경, 모바일 게시판 메뉴와 경로 이동 후 닫기, 출석 문구 변경과 로컬 출석 요청, 홈 일정 전환·상세 대화상자, 로컬 응원 요청, 글 상세 이동 상태와 댓글 수정·취소, 갤러리 정렬·업로드 대화상자, 상점 필터·정렬·구매 대화상자, 인벤토리 아이템 사용 대상 목록, 닉네임 설정 토스트, 콜백 상태와 로컬 홈 이동을 확인했다. 관리자·일반 회원·비회원 표시 조건을 분리해 확인했다.
- `npm.cmd run build`와 `git diff --check`를 통과했다. 빌드는 기존 번들 크기 경고가 표시된다. 린트는 오류 357개·경고 431개로 종료 코드 1이다. 직전 리뉴얼 기록은 오류 357개·경고 436개다.

## 남은 문제 및 확인하지 못한 범위

- 일반 글 직접 진입 시 추천 글이 라우팅 상태를 요구하는 기존 문제와 타인 활동의 My 분기는 [페이지 인벤토리](PAGE_INVENTORY.md)의 라우팅 회귀 항목에 기록돼 있다. 상세의 브라우저 검증은 정상 이동 상태를 기준으로 했다.
- 운영 OAuth 공급자 연결 및 이메일 실전송, 실제 운영 데이터 갱신·구매·권한 변경, 실시간 채팅 서버, 실기기 Safari·스크린 리더는 직접 확인하지 않았다. 아티스트 관련 콘텐츠는 홈과 유리노트를, 댓글은 기존 게시글 상세를 확인했다. 코드에는 독립된 아티스트 소개 경로나 답글 화면이 없다.
