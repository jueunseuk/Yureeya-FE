# 유리야 디자인 시스템

## 브랜드와 시범 화면

**Clear Glass & Editorial.** 유리의 사진과 음악을 중심으로 배치하고, 밝은 표면·여백·얇은 구분선으로 맑은 인상을 만든다. 홈은 기존 배너와 공지·최신 글을 먼저 보여준다. 자유 게시판은 제목과 메타데이터의 밀도를 유지하고, 유리노트는 정사각형 슬롯에 커버의 원본 비율을 보존한다.

## 스타일 진입점과 토큰

`src/App.jsx`가 `src/styles/index.css`를 불러온다. styled-components에서 용도에 맞는 CSS 변수를 사용한다.

| 구현 | 기준 |
| --- | --- |
| `color.css` | Glass Teal `--primary-50…950`, Soft Sand `--secondary-50…950`, Cool Gray `--neutral-0…950`. 브랜드·주요 액션은 라이트 `#28666B` / 다크 `#8CCBCD`, 배경은 `#F8FAFB` / `#10171C`, 표면은 `#FFFFFF` / `#19232A`다. |
| `color.css` 의미 색상 | `--color-background`, `--color-surface` 및 secondary/hover/active, text-primary/secondary/muted/disabled/inverse, border/divider, primary/on-primary, secondary, link/focus/overlay. success·warning·danger·information은 fg/bg/border로 구분한다. |
| `font.css`, `typography.css` | Pretendard Variable WOFF2 동적 서브셋과 시스템 대체 글꼴. `typo-display` 32–44px, heading-1/2/3 26–32/22–26/18–22px, title-1/2 17/15px, content-1/2 16/14px, caption 12px, label 13px. `--font-*` 축약 토큰과 시각 클래스, HTML 제목 계층을 함께 사용한다. |
| `spacing.css` | 4px 간격 스케일, 유동 거터 16–32px, 최대 컨텐츠 폭 1280px, 읽기 폭 760px, 사이드바 216px, 주요 터치 목표 44px. |
| `radius.css`, `shadow.css` | 0, 4, 6, 8, 12, 16px 및 원형. 입력·버튼에는 6px, 사진에는 8–12px를 사용한다. 그림자는 드롭다운과 채팅 열기처럼 배경과 구분이 필요한 요소에 제한한다. |
| `z-index.css`, `transition.css` | 기본·고정·헤더·내비·드롭다운·오버레이·모달·토스트·툴팁 순서. 80/120/180/280/400ms, 표준/진입/이탈 이징, 모션 감소 설정에서 토큰 시간을 0ms로 바꾼다. |
| `global.css` | 박스 모델과 기존 여백 초기화, 기본 글자·배경, 폼 글꼴, 이미지 너비 제한, 링크·선택·키보드 포커스. 신규 읽기 행간은 타입 클래스에서 적용해 에디터와 기존 본문에 미치는 영향을 줄였다. |

폰트는 기존 Pretendard 계열을 유지하면서 중복 로딩을 단일 동적 서브셋 CSS로 교체했다. [Pretendard 공식 배포 문서와 라이선스](https://github.com/orioncactus/pretendard/tree/main/packages/pretendard)

## Phase 4 피드백 반영

| 대상 | 적용 규칙과 근거 |
| --- | --- |
| 버튼과 입력 | `src/common/basic/FormControls.js`의 Button, IconButton, TextField, TextArea, SelectField와 밀도/입력 스타일을 재사용한다. small·medium·large의 데스크톱 최소 높이는 30·36·44px이고 모바일 주요 컨트롤은 44px를 유지한다. 시각 여백은 4–8px 세로, 8–16px 가로 스케일이다. |
| 테마 | `src/components/layout/ThemeSelect.jsx`가 `src/common/basic/Dropdown.jsx`의 아이콘 팝오버에서 라이트·다크·시스템을 고른다. 선택 항목은 체크와 강조로 표시한다. Escape, 바깥 클릭, 메뉴에서 포커스가 벗어나는 경우에 닫힌다. |
| 모바일 메뉴 | `src/components/layout/HomeLayout.jsx`의 드로어는 상단 닫기, 계정 36px 아바타와 간단한 요약, 검색, 즐겨찾기·주요 게시판, 접이식 게시판 그룹과 통계 순이다. 브라우저 높이 안에서 콘텐츠가 스크롤되고 열림 중에는 배경 스크롤을 제한한다. 같은 기능 인스턴스가 데스크톱 사이드바에 배치된다. |
| 컴포넌트 확장 | `NavigationControls.js`의 Pagination·PageButton·TabList·Tab, `Modal.jsx`·`useOverlay.js`의 모달 포커스와 Escape, `Toast.js`의 상태 표시, 기존 `Skeleton.js`의 테마·모션 감소를 사용한다. 기존 확인 대화상자·알림의 처리 순서를 유지한다. |
| 정보 밀도 | 섹션 간격은 24–36px로 줄였다. 푸터의 상하 여백 16px, 링크 행 30px와 기존 그룹을 사용한다. 일반 목록의 제목과 메타데이터는 작은 화면에서 쌓고, 열이 중요한 관리 표는 `TableRegion.js`에서 자체 스크롤한다. |

## 테마

- `index.html`의 초기 스크립트가 앱 마운트 전 저장된 선호를 읽고 `data-theme-preference`, `data-theme`을 설정한다. 기본은 라이트다. `src/components/layout/ThemeSelect.jsx`에서 라이트·다크·시스템을 선택해 `yureeya-ui-theme`에 저장한다. 시스템 선택 중 OS 설정 변경을 반영한다.
- 입력과 스크롤은 `color-scheme`을 따른다. 공통 모달, 인증, 채팅 등 토큰 적용 화면은 문서 테마를 따른다. Quill 작성 화면과 Nivo의 기본 텍스트·테두리·툴팁도 의미 색상에 연결했다. 사용자 색이나 저장 콘텐츠의 색은 기존 데이터와 매핑을 따른다.

## 공통 UI와 반응형 적용

- `src/common/basic/FormControls.js`의 Button 기본/primary, TextField, SelectField를 검색·테마·필터·페이지네이션에 사용한다. 입력은 레이블과 기존 value/이벤트를 유지한다. 버튼의 호버·활성·비활성에 토큰을 적용하고 선택·포커스는 의미 속성으로 표현한다.
- `src/components/home/sectionStyles.js`에는 위젯 제목, 동작, 요약 행 패턴이 있다. 화면 데이터와 상태 분기는 각 기능 파일에 둔다. 자유 게시판과 앨범의 로딩·빈 결과·실패는 기존 요청 결과를 보며 자동 재시도를 추가하지 않았다.
- `src/styles/breakpoint.js`의 min-width 값은 480/768/1024/1440px다. 기본 한 열과 모바일 메뉴에서 시작하고, 768px부터 홈 위젯·앨범 열·게시판 표를 확장하며 1024px부터 사이드바를 상시 표시한다. `HomeLayout.jsx`가 같은 사이드바를 두 뷰포트에서 한 번만 마운트한다. 하단 고정 요소는 율톡 기존 진입점 하나다.
- 자유 게시판은 작은 화면에 제목, 작성자·작성일·조회·추천을 재배치한다. 공통 요약의 표는 좁은 화면에서 제목과 메타데이터를 나눠 표시한다. 문서의 전역 가로 스크롤 차단은 사용하지 않는다.

## 홈 편집 레이아웃과 표

- 홈은 원본 배너 사진 위에 아티스트명과 게시글·앨범 바로가기를 둔다. 공지 아래의 커뮤니티 피드는 넓은 화면에서 최신 글과 일정·응원으로 나뉜다. 갤러리는 첫 사진을 넓게 사용하는 모자이크를, 음악 영역은 영상과 앨범·아티스트 링크를 사용한다.
- 사이드바 계정은 이름과 권한·가입 정보, 두 열의 활동 수치, 역할별 동작으로 구성한다. 모바일의 바로가기 토글은 같은 콘텐츠를 써서 높이를 줄이고, 데스크톱에서는 활동과 둘러보기 그룹을 상시 표시한다.
- 표는 기존 의미 색상을 사용하고 `--table-cell-block`, `--table-cell-inline`, `--table-row-height`를 공유한다. 셀 기본 간격은 가로·세로 8px, 행 기본 높이는 40px다. Compact 변형은 세로 4px·행 32px를 사용한다. [테이블 인벤토리](TABLE_INVENTORY.md)

## 전수 검수 적용 규칙

- 화면 폭을 공유하는 입력과 버튼은 `FormControls.js`의 `FormRow`에 배치한다. 모바일은 한 열이고 태블릿부터 입력의 `minmax(0, 1fr)` 영역과 버튼의 고유 너비를 사용한다.
- 이미지 목록은 `MediaGrid.jsx`의 `MediaGrid` 또는 `MerchandiseGrid`와 정사각형 `MediaPreview`를 활용한다. 자동 열은 적은 결과도 동일한 너비를 유지한다. 사진은 `cover`, 상품과 앨범 표지는 `contain`을 사용한다.
- 목록 빈 상태는 `contentStyles.js`의 `ContentState`, 확인 대화상자 하단은 `Modal.jsx`의 `ModalActions`를 사용한다. 자세한 확인 범위는 [UI/UX 전수 검수](UI_AUDIT.md)에 기록한다.
