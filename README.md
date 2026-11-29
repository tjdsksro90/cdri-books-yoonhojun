## 프로젝트 개요

- **도서 검색**: 검색어로 전체 검색하거나, 상세 검색(제목 / 저자명 / 출판사)으로 조건을 정해 검색합니다.
- **검색 기록**: 최근 검색어를 최대 8개까지 저장하고, 브라우저를 다시 열어도 유지됩니다.
- **검색 결과**: 페이지당 10개씩 무한 스크롤로 불러오고, 상세보기를 누르면 책 소개와 가격 정보가 추가로 펼쳐집니다.
- **구매하기**: 책의 상세 페이지를 새 탭으로 엽니다.
- **찜하기**: 책 이미지 오른쪽 위 하트로 찜하고, "내가 찜한 책" 화면에서 모아 봅니다. 찜한 시점의 책 정보를 저장하므로 이후 API 결과와 다를 수 있습니다.
- 디자인은 Figma(1920px)를 기준으로 구현했고, 디자인에 없는 모바일·태블릿 화면도 반응형으로 대응했습니다.

## 실행 방법 및 환경 설정

### 요구 사항

- Node.js 22 이상 (개발 환경: Node 22.23 / npm 10.9)
- 카카오 디벨로퍼스 REST API 키

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

루트의 `.env.example`을 복사해 `.env`를 만들고 REST API 키를 넣습니다.

```bash
cp .env.example .env
```

```
VITE_KAKAO_REST_API_KEY=발급받은_REST_API_키
```

- `.env`는 `.gitignore`에 포함되어 저장소에 올라가지 않습니다.

### 3. 실행

```bash
npm run dev        # 개발 서버 (http://localhost:5173)
npm run build      # 타입 체크 + 프로덕션 빌드
npm run preview    # 빌드 결과 미리보기
npm test           # 테스트 1회 실행
npm run test:watch # 테스트 watch 모드
npm run lint       # oxlint 검사
```

## 폴더 구조 및 주요 코드 설명

화면을 그리는 컴포넌트와 상태·동작을 담당하는 훅을 나눠서, 페이지와 컴포넌트는 "무엇을 보여줄지"만 다루도록 구성했습니다.

```
src
├── api/
│   └── book.ts                    # 카카오 책 검색 API (fetch, AbortSignal 지원)
├── components/
│   ├── book/                      # 도서 목록
│   │   ├── InfiniteBookList.tsx       # 목록 + 무한 스크롤 감지 + 다음 페이지 로딩/재시도
│   │   ├── BookList.tsx               # 도서 목록 (memo)
│   │   ├── BookListItem.tsx           # 도서 한 줄 (펼침 상태, 찜, 두 화면 중 선택)
│   │   ├── BookItemSummary.tsx        # 접힌 화면
│   │   ├── BookItemDetail.tsx         # 펼친 화면 (책 소개, 가격)
│   │   ├── BookPrice.tsx              # 원가·할인가
│   │   ├── BookThumbnail.tsx          # 썸네일 + 찜 하트 버튼
│   │   └── BookListSkeleton.tsx       # 로딩 스켈레톤
│   ├── common/                    # 여러 화면에서 재사용
│   │   ├── Button.tsx                 # Button / ButtonLink (variant: primary·gray·outline, size: sm·md·lg)
│   │   ├── PageHeader.tsx             # 페이지 제목 + "OO 총 N건"
│   │   ├── ResultCount.tsx            # "OO 총 N건"
│   │   ├── EmptyState.tsx             # 결과 없음 화면
│   │   └── ConfirmDialog.tsx          # 확인 다이얼로그 (<dialog>)
│   ├── search/                    # 검색
│   │   ├── BookSearchForm.tsx         # 검색창 + 상세검색 버튼·팝업 배치
│   │   ├── SearchBox.tsx              # 검색창 (combobox) + 검색 기록 드롭다운
│   │   ├── SearchHistory.tsx          # 검색 기록 목록
│   │   ├── DetailSearchPopup.tsx      # 상세검색 팝업
│   │   └── TargetSelect.tsx           # 검색 조건 셀렉트 (제목/저자명/출판사)
│   ├── layout/                    # 공통 헤더와 레이아웃
│   └── icons/                     # Figma에서 가져온 SVG 아이콘
├── hooks/
│   ├── useBookSearch.ts               # useInfiniteQuery로 검색 + 페이지 처리
│   ├── useBookSearchResult.ts         # 검색 화면에 필요한 결과·로딩·에러·다음 페이지 정보
│   ├── useBookSearchForm.ts           # 검색 폼 상태와 검색 실행 규칙 (전체/상세 상호 초기화)
│   ├── useSearchHistoryNavigation.ts  # 검색 기록 열기·닫기와 키보드 조작
│   ├── useExpandAnimation.ts          # 상세보기 펼침 높이 + 썸네일·제목 이동 애니메이션
│   ├── useInfiniteScroll.ts           # IntersectionObserver로 목록 끝 감지
│   ├── usePagination.ts               # 가진 목록을 N개씩 보여주기 (찜 목록)
│   └── useClickOutside.ts             # 영역 바깥 클릭 감지 (팝업·셀렉트)
├── pages/
│   ├── SearchPage.tsx                 # 도서 검색 화면 (/)
│   └── WishlistPage.tsx               # 내가 찜한 책 화면 (/wishlist)
├── stores/                        # zustand 클라이언트 상태
│   ├── searchStore.ts                 # 검색 조건 · 검색창 입력값 · 상세검색 조건
│   ├── searchHistoryStore.ts          # 검색 기록 (persist → localStorage)
│   └── wishlistStore.ts               # 찜 목록 (persist → localStorage)
├── utils/
│   ├── toBookItem.ts                  # API 응답 → 화면용 데이터 변환
│   ├── bookText.ts                    # 제목·저자·소개 대체 문구, 가격 표시
│   └── playFlip.ts                    # FLIP 애니메이션 (이전 위치 → 새 위치)
├── types/book.ts                  # API 응답 타입과 화면용 타입
├── test/                          # 테스트 설정과 공통 유틸 (IntersectionObserver mock 등)
└── index.css                      # Tailwind + Figma 디자인 토큰(@theme)
```

### 데이터 흐름

1. `BookSearchForm`에서 검색하면 `useBookSearchForm`이 검색 기록을 저장하고, 사용하지 않은 쪽(검색창 또는 상세검색) 입력을 초기화한 뒤 검색 조건을 넘깁니다.
2. `useBookSearchResult`가 검색 조건(`query`, `target`)을 `searchStore`에 저장하고, `useBookSearch`(React Query `useInfiniteQuery`)로 요청합니다.
3. API 응답은 `select`에서 `toBookItem`으로 화면에 필요한 형태로 바꾸고, 페이지 사이에 중복된 책은 제거합니다.
4. `InfiniteBookList`가 목록 끝을 감지하면 다음 페이지를 요청합니다.

### 주요 코드

- **`useBookSearch`**: 검색 조건을 `queryKey`로 써서 검색어·조건별로 캐시합니다. `is_end`이거나 카카오 API 최대 페이지(50)에 도달하면 더 이상 요청하지 않습니다. 검색 조건이 바뀌거나 화면을 벗어나면 진행 중인 요청을 `AbortSignal`로 취소합니다.
- **`useBookSearchForm`**: 전체 검색과 상세 검색이 공통으로 거치는 `executeSearch`에서 검색 기록 저장, 팝업 닫기, 상호 초기화를 처리합니다. 전체 검색과 상세 검색은 동시에 쓸 수 없어서, 상세 검색을 하면 검색창을 비우고 전체 검색을 하면 상세 검색 조건을 초기화합니다.
- **`InfiniteBookList`**: 검색 화면(API 페이지)과 찜 화면(이미 가진 목록을 10개씩)이 같은 컴포넌트를 씁니다. 다음 페이지 요청이 실패하면 목록을 유지하고 "다시 시도" 버튼을 보여줍니다.
- **`useExpandAnimation` + `playFlip`**: 상세보기를 펼칠 때 애니메이션 동안에만 높이를 px로 고정했다가 `auto`로 되돌려, 화면 크기가 바뀌어도 내용에 맞게 높이가 바뀝니다. 접힌 화면과 펼친 화면은 서로 다른 요소라서, 썸네일과 제목은 FLIP 방식으로 이전 위치·크기에서 새 위치로 옮겨 가게 했습니다.
- **`wishlistStore`**: 찜한 시점의 책 데이터를 zustand `persist`로 localStorage에 저장하고, 불러올 때 저장된 값이 올바른 형태인지 검증합니다.

## 라이브러리 선택 이유

| 라이브러리                   | 선택 이유                                                                                                                                                                                                                                                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React Query**              | 검색 결과는 서버 상태라 캐싱·로딩·에러·재시도를 직접 관리하기보다 React Query에 맡겼습니다. `useInfiniteQuery`로 페이지 단위 요청을 간단하게 처리했고, `staleTime` 5분으로 같은 검색을 다시 하거나 화면을 오갈 때 API를 다시 부르지 않습니다.                                                                                         |
| **zustand**                  | 검색 조건, 찜 목록, 검색 기록처럼 여러 화면에서 쓰는 클라이언트 상태를 관리합니다. Provider 없이 쓸 수 있고, `persist` 미들웨어로 localStorage 저장을 직접 구현하지 않아도 됩니다. 필요한 값만 구독할 수 있어서 하트를 눌렀을 때 해당 책만 다시 렌더링됩니다. 서버 상태는 React Query, 클라이언트 상태는 zustand로 역할을 나눴습니다. |
| **Tailwind CSS v4**          | Figma 색상·타이포그래피를 `@theme`에 토큰으로 정의해 `text-title1`, `bg-primary`처럼 디자인 이름 그대로 쓸 수 있습니다. 모바일 우선 반응형을 클래스로 바로 작성할 수 있어 빠르게 구현할 수 있었습니다.                                                                                                                                |
| **react-router**             | "도서 검색"과 "내가 찜한 책"을 주소로 구분해 새로고침·뒤로가기가 자연스럽게 동작하도록 했습니다. 공통 헤더는 중첩 라우트(`Layout` + `Outlet`)로 공유합니다.                                                                                                                                                                           |
| **Vitest + Testing Library** | Vite 설정을 그대로 공유해 별도 설정이 거의 없고, 사용자가 화면에서 하는 행동(입력, 클릭, 키보드) 기준으로 테스트를 작성할 수 있습니다.                                                                                                                                                                                                |
| **oxlint**                   | 빠른 린트. 상대 경로 import를 금지하는 규칙을 추가해 `@/` 절대 경로로 통일했습니다.                                                                                                                                                                                                                                                   |

HTTP 요청은 GET 요청 하나뿐이라 axios 대신 `fetch`를 사용했습니다.

## 강조하고 싶은 기능

### 1. Figma 디자인 토큰화와 반응형

- Figma Style 보드의 색상·텍스트 스타일을 Tailwind `@theme` 토큰으로 옮겨, 1920px 기준에서 Figma 좌표와 같은 위치로 구현했습니다.
- Figma에는 데스크톱만 있지만, 모바일 우선으로 작성해 375px부터 대응합니다. 레이아웃은 `absolute` 대신 flex/grid 흐름으로 배치해 화면 폭이 바뀌어도 내용이 밀리면서 자연스럽게 쌓입니다.

### 2. 검색 경험

- **검색 기록**: 최신순·중복 제거·최대 8개, 브라우저를 다시 열어도 유지됩니다.
- **키보드 조작**: 검색창에서 ↓로 기록 열기, ↑↓로 선택, Enter로 검색, Delete로 삭제할 수 있습니다. `combobox` / `listbox` / `aria-activedescendant`로 스크린리더에서도 선택한 기록을 읽어 줍니다.
- **한글 입력 대응**: 조합 중 keydown이 중복되어 화살표가 두 칸씩 이동하는 문제를 막았습니다.
- **전체 검색 ↔ 상세 검색 상호 초기화**: 두 검색을 동시에 쓸 수 없다는 기획에 맞춰 한쪽을 검색하면 다른 쪽을 초기화합니다.
- 빈 검색어를 제출하면 입력 오류를 안내합니다.

### 3. 무한 스크롤과 로딩 최적화

- `IntersectionObserver`로 목록 끝을 감지해 scroll 이벤트 없이 다음 페이지를 불러옵니다. 끝에 닿기 200px 전에 미리 요청합니다.
- 다음 페이지 요청이 실패해도 이미 불러온 목록은 유지하고 "다시 시도" 버튼을 보여줍니다.
- 검색 조건이 바뀌거나 화면을 벗어나면 진행 중인 요청을 취소합니다.
- 다른 화면에 갔다 돌아와도 검색어와 검색 결과가 유지되고, 캐시를 사용해 API를 다시 부르지 않습니다.
- 썸네일은 `loading="lazy"`로 화면에 가까워질 때 불러오고, `decoding="async"`로 이미지 해석이 스크롤을 막지 않게 했습니다.
- 목록 항목에 `content-visibility: auto`를 적용해, 무한 스크롤로 도서가 많이 쌓여도 화면 밖 항목의 레이아웃·그리기를 건너뜁니다. `contain-intrinsic-size`로 예상 높이를 지정해 스크롤바가 튀지 않게 했습니다.
- 결과 없음 아이콘을 표시 크기(80×80)의 2배인 160×160으로 줄여 518KB → 13KB로 경량화했습니다.

### 4. 불필요한 리렌더링 방지

| 상황                 | 다시 렌더링되는 도서 |
| -------------------- | -------------------- |
| 검색창에 입력        | 없음                 |
| 하트(찜) 클릭        | 누른 책 1권만        |
| 다음 페이지 불러오기 | 새로 추가된 책만     |

- 검색창 입력값과 실제 검색 조건을 store에서 따로 구독해, 글자를 입력할 때 목록은 다시 그려지지 않습니다.
- 각 도서는 `useIsWishlisted(id)`로 자기 찜 여부만 구독합니다.
- React Query `select` 결과의 구조 공유와 `memo`로, 다음 페이지를 불러와도 이미 보이는 도서는 다시 그려지지 않습니다.
- 위 동작은 렌더링 횟수를 세는 테스트(`SearchPage.render.test.tsx`)로 검증합니다.

### 5. 자연스러운 상세보기 전환

- 높이는 펼치는 동안만 고정했다가 `auto`로 되돌려, 모든 화면 폭에서 내용이 밀리면서 아래로 자연스럽게 내려갑니다.
- 썸네일은 그 자리에서 커지거나 작아지고, 제목·저자는 새 위치로 이동합니다. 한쪽 상태에만 있는 내용(책 소개, 가격, 구매하기)만 서서히 나타나서 화면 전체가 깜빡이지 않습니다.
- OS의 "동작 줄이기" 설정을 켠 사용자에게는 애니메이션을 적용하지 않습니다.

### 6. 찜하기

- 찜한 시점의 책 정보를 zustand `persist`로 localStorage에 저장해 브라우저를 다시 열어도 유지됩니다.
- "내가 찜한 책"에서 찜을 해제할 때는 확인 다이얼로그를 띄웁니다. 취소·Esc·배경 클릭으로 닫으면 포커스를 원래 하트 버튼으로 돌려주고, 해제하면 제목으로 포커스를 옮깁니다.

### 7. 재사용 가능한 구조

- `Button`, `PageHeader`, `EmptyState`, `InfiniteBookList`를 두 페이지에서 함께 사용합니다.
- 상태와 동작은 훅(`useBookSearchForm`, `useBookSearchResult`, `useSearchHistoryNavigation`, `useExpandAnimation` 등)으로 분리해, 페이지와 컴포넌트는 화면을 그리는 데 집중합니다.

### 8. 테스트

- 컴포넌트·훅·store·페이지 단위로 테스트를 작성했습니다. (검색 기록 규칙, 상세 검색 초기화, 무한 스크롤, 다음 페이지 실패 처리, 찜 저장, 키보드 조작, 리렌더링 범위, API 호출 횟수 등)
- jsdom에 없는 `IntersectionObserver`는 직접 mock을 만들어 "목록 끝이 보이는 상황"을 테스트에서 재현했습니다.

## 참고 사항

- 이 프로젝트는 별도 서버 없이 브라우저에서 카카오 API를 직접 호출합니다. 따라서 `.env`로 키를 저장소에서 분리했지만, 빌드 결과물과 네트워크 요청에는 키가 포함됩니다. 실제 서비스라면 API 요청을 서버(프록시)에서 대신 처리해야 합니다.
- 카카오 API의 저자명(`person`) 검색은 이름 전체가 일치해야 결과가 나옵니다. (예: "무라카미" 0건, "무라카미 하루키" 검색됨)
