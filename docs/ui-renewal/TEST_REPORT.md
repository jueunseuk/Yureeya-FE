# UI 리뉴얼 검증 보고서

## 계정·홈·테이블 추가 개선 검증

Chrome에서 Vite 로컬 서버와 루프백 API 응답을 사용했다. 테스트 데이터를 가진 회원·비회원 화면을 열고 데스크톱 및 모바일 캡처를 비교했다.

| 검증 항목 | 확인 범위 |
| --- | --- |
| 계정 | 390px·1440px 라이트·다크, 비회원 로그인 진입, 긴 닉네임, 활동 수치 조회·표시, 모바일 바로가기 펼침, 현재 인벤토리 메뉴 강조 |
| 홈 | 320·390·768·1024·1440px 라이트·다크, 문서 전체 가로 넘침, 갤러리 12개 항목, 최신 글 이동 상태, 기존 조회 및 응원 요청 |
| 표 | 30개 표 관련 경로에서 라이트 320·390·768·1440px와 다크 390·1440px를 확인했다. 글 상세의 관련 글 표를 포함해 181회 검사했다. 운영 표 내부 스크롤, 페이지네이션과 요청 파라미터, 수록곡 행 이동, 일정 상세 열기·닫기와 월 이동, 공지 키보드 진입을 확인했다. 회원 홈에서는 스포트라이트 안내를 320px에서 열어 가로 폭을 확인했다. |
| 빌드 및 검사 | `npm.cmd run build`와 `git diff --check` 통과. 기존 번들 크기 경고가 표시된다. `npm.cmd run lint`는 기존과 같은 오류 357개·경고 436개로 종료 코드 1이다. |

### 비교 화면

| 영역 | 화면 |
| --- | --- |
| 계정 | [390px 라이트 비회원](screenshots/editorial/account-guest-390-light.jpg) · [390px 라이트 회원](screenshots/editorial/account-member-390-light.jpg) · [1440px 다크 회원](screenshots/editorial/account-member-1440-dark.jpg) |
| 홈 | [1440px 라이트](screenshots/editorial/home-1440-light.jpg) · [390px 다크](screenshots/editorial/home-390-dark.jpg) · [갤러리 1440px 다크](screenshots/editorial/home-gallery-1440-dark.jpg) |
| 표 | [자유 게시판 390px 다크](screenshots/editorial/table-free-390-dark.jpg) · [관리 1440px 라이트](screenshots/editorial/table-manage-1440-light.jpg) · [캘린더 390px 다크](screenshots/editorial/table-calendar-390-dark.jpg) |

운영 API 및 실제 OAuth, 운영 권한에 따른 데이터 변경, YouTube 실재생, 실기기 Safari와 스크린 리더는 이번 검증 범위 밖이다. 테스트 스크립트와 응답 데이터는 로컬 임시 경로에 두었다.

## Phase 7 최종 검증

격리한 Chrome과 루프백 응답으로 라우트, 반응형, 테마와 실제 UI 인터랙션을 검증했다. 운영 API와 백엔드 데이터는 이 검증에 사용하지 않았다.

| 검증 | 결과 |
| --- | --- |
| 빌드 | `npm.cmd run build` 통과. 기존 Vite 청크 크기 경고를 확인했다. |
| 린트 | `npm.cmd run lint` 종료 코드 1. 오류 357개·경고 436개이며, Phase 3의 진단과 비교해 새 진단은 없다. 기존 기능 오류의 처리 흐름은 유지했다. |
| 화면 탐색 | 게시판·상세·에디터·활동·상점·설정·인증·안내 등을 포함한 60개 경로를 390px와 1440px에서 확인했다. 120개 조합에서 문서 가로 넘침, 라우터 오류 화면, 브라우저 미처리 예외를 찾지 못했다. |
| 다크·반응형 | 홈·자유 게시판·앨범·설정을 320·360·390·430·768·1024·1280·1440·1920px에서 추가 점검했다. 출석의 고정 아이콘 위치, 인벤토리 탭, 320px 설정의 배너와 즐겨찾기 그룹을 조정했다. |
| 기능 회귀 | 테마 선택·새로고침·시스템 전환, 드로어 내부 스크롤·그룹 접기·Escape·포커스 복원·경로 이동 후 닫기, 검색 키워드, 자유 게시판 페이지와 상세 이동 상태, 앨범 필터·상세 이동, 이메일 로그인 진입, 갤러리 모달 닫기, 로컬 닉네임 저장 토스트, 다크 프로필 선 그래프·출석 캘린더를 확인했다. |
| 소스 보호 | 수정된 JS·JSX 구문, `git diff --check`를 확인했다. 라우터 정의, API·Recoil·기존 인증 훅, 상수, 패키지, 배포 환경의 변경은 없다. |

실제 OAuth·회원가입 완료, 운영 계정의 권한별 쓰기, 상점 구매·아이템 사용 등 운영 데이터 변경, 실시간 채팅 송수신, 모바일 실기기·스크린 리더 전수 검증은 별도 검증이 필요하다. 기존 분석에 기록된 타인 활동 분기와 일부 상세 직접 진입 의존성은 유지했다. `package.json`에 테스트 스크립트는 없다.

### Phase 7 화면

| 화면 | 캡처 |
| --- | --- |
| 테마·모바일 메뉴 | [테마 팝오버](screenshots/phase7/theme-popover-390-light.jpg) · [회원용 드로어](screenshots/phase7/drawer-member-390-light.jpg) |
| 시범 화면 | [홈 데스크톱](screenshots/phase7/home-1440-light.jpg) · [자유 게시판 모바일 다크](screenshots/phase7/board-390-dark.jpg) · [앨범 데스크톱 다크](screenshots/phase7/albums-1440-dark.jpg) |
| 적용 범위 확장 | [갤러리 모달](screenshots/phase7/gallery-modal-390-light.jpg) · [로그인](screenshots/phase7/login-390-light.jpg) · [프로필](screenshots/phase7/profile-1440-light.jpg) · [랭킹](screenshots/phase7/ranking-390-light.jpg) · [설정](screenshots/phase7/setting-390-dark.jpg) · [푸터](screenshots/phase7/footer-390-dark.jpg) |

## Phase 3 비교 기록

### 실행 결과

| 대상 | 결과 |
| --- | --- |
| `npm.cmd run build` | 기존·변경 빌드 통과. 두 빌드 모두 Vite의 500kB 청크 크기 경고가 있었다. 출력은 임시 디렉터리에 생성했다. |
| `npm.cmd run lint` | 기존 359 오류·439 경고 → 변경 후 359 오류·436 경고. 기존 오류 때문에 종료 코드 1이다. |
| 테스트 스크립트 | `package.json`에 test 스크립트가 없다. Chrome 자동화로 시범 경로를 검증했다. |
| 반응형 | `/`, `/free`, `/yureenote/albums`를 320·360·390·430·768·1024·1280·1440·1920px에서 열어 문서 가로 넘침이 없음을 확인했다. 기존 세 화면은 390px에서 문서 폭이 1080px이었다. 다크 화면은 390px 및 1440px에서도 넘침과 표시를 확인했다. |
| 테마·접근성 | 기본 라이트, 다크 선택과 새로고침 유지, 시스템 변경 및 시스템 선호 유지, Pretendard Variable 로드, 모바일 메뉴의 펼침 상태·Escape 후 포커스 복귀를 확인했다. 추출한 주요 색상 조합은 일반 텍스트 6.17:1 이상, 표면 위 포커스·입력 테두리 3.95:1 이상이었다. |
| 시범 동작 | 검색 범위와 키워드의 Enter 이동, 자유 게시판 쿼리 페이지와 0 기반 API 페이지, 편지의 별도 게시판 ID, 로그인 상태에서 글 상세 이동 state, 앨범 유형·검색·빈 결과와 트랙 목록 이동, 알림 열기·닫기와 율톡 패널 진입을 확인했다. 검증 시 수집한 브라우저 미처리 예외는 0건이다. |
| 변경 범위 | `git diff --check` 통과. 기존 API·상태·인증 훅, 라우트 정의, 상수, 패키지·빌드·배포 설정에 diff가 없다. |

Chrome DevTools Protocol과 루프백 전용 테스트 응답을 사용했다. 스크린샷의 게시글·사용자·앨범명과 앨범 데이터는 검증용이며 애플리케이션 소스에 포함하지 않았다. 아티스트 사진과 썸네일에는 저장소에 있던 이미지를 사용했다. 검증 중 외부 앱 API와 운영 데이터 액션은 호출하지 않았다. 실제 환경의 OAuth·권한별 쓰기·채팅 송수신, 실제 앨범 이미지·유튜브, 모바일 실기기·스크린 리더, 나머지 페이지의 전체 회귀는 후속 검증 범위다.

### 브라우저 화면

| 화면 | 기존 | 시범 라이트 | 시범 다크 |
| --- | --- | --- | --- |
| 홈 | [390px](screenshots/before-home-390.jpg) · [1440px](screenshots/before-home-1440.jpg) | [390px](screenshots/after-home-390.jpg) · [1440px](screenshots/after-home-1440.jpg) | [390px](screenshots/after-home-390-dark.jpg) · [1440px](screenshots/after-home-1440-dark.jpg) |
| 자유 게시판 | [390px](screenshots/before-board-390.jpg) · [1440px](screenshots/before-board-1440.jpg) | [390px](screenshots/after-board-390.jpg) · [1440px](screenshots/after-board-1440.jpg) | [390px](screenshots/after-board-390-dark.jpg) · [1440px](screenshots/after-board-1440-dark.jpg) |
| 유리노트 앨범 | [390px](screenshots/before-albums-390.jpg) · [1440px](screenshots/before-albums-1440.jpg) | [390px](screenshots/after-albums-390.jpg) · [1440px](screenshots/after-albums-1440.jpg) | [390px](screenshots/after-albums-390-dark.jpg) · [1440px](screenshots/after-albums-1440-dark.jpg) |

[모바일 메뉴와 검색을 펼친 화면](screenshots/after-home-menu-390-dark.jpg)

## 로컬 검토

```powershell
npm.cmd run dev
```

Vite가 표시하는 로컬 주소에서 `/`, `/free`, `/yureenote/albums`를 연다. 헤더에서 라이트·다크·시스템을 고르고, 좁은 화면에서 **메뉴·검색**을 펼친다. 로컬에서 기존 백엔드 환경 설정으로 연결하면 실데이터가 표시된다.
