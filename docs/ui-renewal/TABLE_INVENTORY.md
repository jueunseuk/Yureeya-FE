# 테이블 인벤토리

기존 JSX의 HTML 표 33개 중 홈 최신 글 1개를 에디토리얼 목록으로 전환했다. 나머지 32개 표에 공통 스타일을 적용하고, 표 형태로 표시하던 4개 화면을 공통 시맨틱 표로 구성했다. 아래 개수는 소스의 표 선언 기준이다.

| 유형 | 개수 | 구현 위치와 모바일 전략 |
| --- | ---: | --- |
| 게시판과 주간 출석 | 17 | `src/components/board/{announcementBoard,applyBoard,artBoard,attendanceBoard,complaintBoard,concertBoard,coverBoard,eventBoard,favoriteBoard,freeboard,goodsBoard,letterBoard,newBoard,popularBoard,qnaBoard,suggestionBoard,unreleasedBoard}/index.jsx`. 일반 게시판은 제목을 먼저 표시하고 작성자·날짜·수치를 아래로 배치한다. 주간 출석과 열이 많은 운영 목록은 표 자체에서 스크롤한다. |
| 홈 요약 | 3 | `src/components/home/{announcement,loudSpeaker,qna}/index.jsx`. 좁은 화면에서 제목과 메타데이터를 나눈다. 요약별 기존 로딩과 빈 결과 분기를 사용한다. |
| 사용자 활동 | 6 | `src/components/user/{MyComments,MyEmpathizedPosts,MyPosts,UserComments,UserEmpathizedPosts,UserPosts}/index.jsx`. 필요한 열을 유지하고 국소 스크롤을 지원한다. |
| 관리자·매니저 | 2 | `src/components/manage/{admin,manager}/index.jsx`. 검색·선택·권한별 버튼을 기존 위치에서 처리하며 각 표만 스크롤한다. |
| 게시글 관련 글 | 1 | `src/components/post/basicPost/index.jsx`. 날짜·작성자와 수치 열을 보존하고 표 영역 안에서 스크롤한다. |
| 이용가이드 | 3 | `src/components/footer/guide/index.jsx`의 경험치·모래알·활동 온도 표. 숫자 열을 오른쪽에 맞추고 설명을 줄바꿈한다. |
| 트랙·크레딧·공방 | 3 | `src/components/yureenote/{songList,songDetail}/index.jsx`, `src/components/craftshop/craft/index.jsx`. 제목·참여자·로그 설명을 유동 열에 두고 순번·수량은 오른쪽에 맞춘다. |
| 월간 캘린더 | 1 | `src/components/calendar/calendarComponent/index.jsx`. 각 주의 7열과 요일 관계를 유지하고 작은 화면에서 자체 스크롤한다. 일정 상세 액션은 키보드와 터치 모두 지원한다. |

## 공통 구현

- `src/common/basic/TableStyles.js`의 `Table`, `TableRow`, `TableHeadCell`, `TableCell`이 표와 각 행·셀의 시각 규칙을 맡는다. `thead`와 `tbody`는 기존 HTML 의미 구조를 유지한다.
- `data-table-density="compact"`는 좁은 패딩, `data-table-interactive`는 행의 호버와 내부 포커스 강조를 적용한다. `data-numeric`은 숫자 열을 정렬하고, `TableAction`은 셀 안의 활동 링크와 일정 동작을 표현한다.
- 로딩은 기존 스켈레톤과 `aria-busy`를 사용한다. `TableState`, `TableStateCell`은 기존 빈 결과·상태 메시지의 간격을 공유한다. 조회나 정렬, 페이지네이션을 공통 컴포넌트에서 처리하는 구조는 추가하지 않았다.
- `src/common/basic/TableRegion.js`는 스크롤 영역의 이름과 최소 너비를 정의한다. 좁은 일반 목록은 `stackedTable`의 헤더와 모바일 메타데이터 배치를 사용한다.
- 저장된 게시글 본문은 현재 DOMPurify 허용 요소에 표가 포함되지 않는다. 해당 본문 처리와 허용 목록은 이번 범위에서 유지했다.
