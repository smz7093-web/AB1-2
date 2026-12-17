# 온기로 빈집 수리 일지

빈집을 고치는 과정을 공정별(철거, 목공, 배관, 전기, 마감)로 기록하는 React SPA입니다.
빈집 재생 서비스 [온기로](https://onkiro.kr)의 색상, 로고, 버튼 같은 기본 UI를 가져와 새로 만들었습니다. 데이터는 온기로와 분리된 별도 Firebase 프로젝트를 씁니다.

- **배포 URL**: https://ab-1-2.vercel.app
- **저장소**: https://github.com/smz7093-web/AB1-2

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| 화면 | React 19, TypeScript, React Router 8 |
| 스타일 | Tailwind CSS 4 |
| 백엔드 | Firebase Authentication, Cloud Firestore |
| 도구 | Vite, ESLint, Vitest |
| 배포 | Vercel |

## 실행 방법

Node.js 22 이상이 필요합니다.

```bash
npm install
cp .env.example .env   # Firebase 콘솔의 웹 앱 설정 값을 채운다
npm run dev            # http://localhost:5173
```

Firebase 프로젝트 없이 로컬 에뮬레이터로 실행할 수도 있습니다. (Java 21 이상 필요, 끄면 데이터가 사라집니다.)

```bash
npm run emulators      # 터미널 1
npm run dev:emu        # 터미널 2
```

| 명령어 | 하는 일 |
| --- | --- |
| `npm run build` | 타입 검사 후 배포용 빌드 |
| `npm run lint` | 코드 검사 |
| `npm test` | 폼 검증 단위 테스트 |

### Firebase 설정

1. Authentication에서 **이메일/비밀번호**와 **익명** 로그인을 켠다. (익명은 '체험으로 시작하기'에 쓴다.)
2. Firestore 데이터베이스를 만들고 `firestore.rules`의 내용을 규칙 탭에 게시한다.
3. 웹 앱을 추가하고 설정 값을 `.env`와 Vercel의 Environment Variables에 넣는다.

## 라우트

| 주소 | 화면 | 로그인 |
| --- | --- | --- |
| `/` | 홈, 최근 작업 3건 | |
| `/logs` | 목록, 공정 필터, 검색 | |
| `/logs/:id` | 상세, 삭제 | 삭제는 작성자만 |
| `/logs/new` | 등록 | 필요 |
| `/logs/:id/edit` | 수정 | 작성자만 |
| `/me` | 내 일지, 로그아웃 | 필요 |
| `/login` | 로그인, 가입, 체험 | |
| 그 밖의 주소 | Not Found | |

## 폴더 구조

```
src/
├── pages/        라우트 단위 화면. 훅으로 데이터를 받아 컴포넌트에 넘긴다
├── components/
│   ├── ui/       Button, Input, Select, Textarea, Card, Notice, PageTitle
│   ├── status/   Loading, ErrorState, EmptyState, AsyncView
│   ├── layout/   Layout, Header, RequireAuth
│   ├── logs/     LogList, LogCard, LogForm, StageFilter 등 일지 전용
│   └── auth/     LoginForm
├── hooks/        useFetch, useLogs, useLog, useLogForm, useIsMounted
├── contexts/     로그인 사용자, 알림 (전역 상태)
└── lib/          Firestore 요청, 검증, 타입, 오류 문구
```

## 설계

### 컴포넌트를 나눈 기준

- **페이지**는 주소, 데이터, 이동을 맡고 **컴포넌트**는 props로 받은 것을 보여주는 일을 맡습니다.
- 두 곳 이상에서 쓰는 모양은 컴포넌트로 뺐습니다. `LogForm`은 등록과 수정이, `LogArticle`은 상세와 미리보기가 함께 씁니다.

### 상태를 둔 위치

| 상태 | 위치 | 이유 |
| --- | --- | --- |
| 폼 입력값, 제출 중, 요청 실패 | `useLogForm` (폼 안) | 다른 화면이 알 필요가 없다 |
| 목록·상세 데이터 | `useLogs`, `useLog` (페이지) | 페이지가 불러와 아래로 내려준다 |
| 검색어 | `LogListPage`의 state | 검색창과 목록의 공통 부모 |
| 고른 공정 | 주소의 `?stage=` | 뒤로 가기와 링크 공유에도 남는다 |
| 로그인 사용자, 알림 | Context | 여러 화면이 함께 쓴다 |

걸러진 목록, 비용 합계, 칸별 오류는 다른 상태에서 계산할 수 있어 state로 두지 않았습니다.

### useEffect와 데이터 요청

`useFetch`의 effect는 화면이 처음 나타날 때, 그리고 의존성인 `fetcher`나 `attempt`가 바뀔 때 실행됩니다.

- `/logs/:id`의 id가 바뀌면 `useCallback`이 새 `fetcher`를 만들고 effect가 다시 요청합니다.
- '다시 시도'를 누르면 `attempt`가 1 늘어 다시 요청합니다.
- 정리 함수가 `ignore`를 true로 바꿔, 화면을 떠난 뒤 늦게 온 응답을 버립니다.

### 로딩, 에러, 빈 상태

요청 상태는 `loading`, `error`, `success` 중 하나입니다. 데이터를 불러오는 모든 화면이 `AsyncView`를 거치므로 같은 모양으로 보입니다.

### 이벤트가 화면을 바꾸는 흐름

| 이벤트 | 상태 변화 | 렌더링 변화 |
| --- | --- | --- |
| 공정 버튼 클릭 | 주소의 `stage` | 목록, 건수, 비용 합계 |
| 폼 입력 | `values` | 미리보기, 글자 수, 칸별 오류 |
| 등록 클릭 | `submitting` → 이동, `toast` | 버튼 스피너 → 상세 화면과 알림 |
| 삭제 클릭 | `step` | 확인 상자 → 목록으로 이동 |

### 보너스 과제

- **전역 상태**: `AuthProvider`, `ToastProvider`
- **성능 최적화**: 검색어를 입력할 때 내용이 그대로인 카드는 다시 그리지 않습니다. (`LogCard`의 `React.memo`, `FilteredLogs`의 `useMemo`)
- **인증**: Firebase Auth와 보호 라우트 `RequireAuth`

## 보안

- `.env`는 `.gitignore`에 넣어 저장소에 올리지 않습니다.
- Firebase 웹 설정 값은 배포된 사이트의 코드에 포함됩니다. 그래서 실제 데이터 보호는 `firestore.rules`가 맡습니다. 읽기는 누구나, 쓰기는 로그인한 사람이, 수정과 삭제는 작성자만 할 수 있습니다. 작성자 이름은 로그인한 계정의 이름과 같아야 합니다.
