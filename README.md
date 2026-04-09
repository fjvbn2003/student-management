# 학생 관리 시스템 (Student Management System)

선생님을 위한 스마트 학생 관리 플랫폼입니다. 학생 정보부터 출결, 상담, 업무까지 학교 생활 전반을 효율적으로 관리할 수 있습니다.

## 주요 기능

| 기능 | 설명 |
|------|------|
| **학생 정보 관리** | 학생 기본 정보(학번, 학년, 반, 연락처 등) 등록 및 조회 |
| **시간표 관리** | 주간 시간표 생성 및 관리 |
| **자리 배치 관리** | 교실 자리 배치도 시각적 관리 및 자동 배치 |
| **출결 관리** | 일별 출석/결석/지각/조퇴/공결 입력 및 통계 |
| **상담 기록** | 학업·진로·개인·가정 등 유형별 상담 기록 및 이력 관리 |
| **업무 관리** | 할 일 목록, 우선순위 설정, 칸반 보드 방식의 업무 관리 |

## 기술 스택

- **Frontend**: [Next.js](https://nextjs.org/) 16 (App Router) + TypeScript
- **Styling**: Tailwind CSS v4
- **Backend & DB**: [Supabase](https://supabase.com/) (PostgreSQL + Auth + RLS)
- **Deployment**: [Vercel](https://vercel.com/)

## 시작하기

### 사전 요구사항

- Node.js 18 이상
- npm 또는 yarn
- Supabase 계정

### 1. 저장소 클론

```bash
git clone https://github.com/fjvbn2003/student-management.git
cd student-management
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경 변수 설정

`.env.local.example`을 복사하여 `.env.local`을 만들고 Supabase 프로젝트 정보를 입력합니다.

```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Supabase 키는 [Supabase 대시보드](https://supabase.com/dashboard) → 프로젝트 → Settings → API에서 확인할 수 있습니다.

### 4. 데이터베이스 스키마 설정

Supabase SQL 에디터에서 `supabase/migrations/20260409000000_initial_schema.sql` 파일의 내용을 실행합니다.

### 5. 개발 서버 실행

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인하세요.

## 프로젝트 구조

```
src/
├── app/
│   ├── (auth)/
│   │   └── login/          # 로그인 페이지
│   ├── (dashboard)/
│   │   ├── layout.tsx      # 사이드바 + 헤더 레이아웃
│   │   ├── dashboard/      # 대시보드 홈
│   │   ├── students/       # 학생 정보 관리
│   │   ├── schedule/       # 시간표 관리
│   │   ├── seating/        # 자리 배치 관리
│   │   ├── attendance/     # 출결 관리
│   │   ├── counseling/     # 상담 기록
│   │   └── tasks/          # 업무 관리
│   ├── globals.css
│   └── layout.tsx
├── components/
│   └── layout/
│       ├── Sidebar.tsx     # 사이드바 네비게이션
│       └── Header.tsx      # 헤더 (로그아웃 버튼)
├── lib/
│   └── supabase/
│       ├── client.ts       # 브라우저 클라이언트
│       ├── server.ts       # 서버 컴포넌트용 클라이언트
│       └── middleware.ts   # 세션 갱신 미들웨어
├── types/
│   ├── database.ts         # Supabase DB 타입 정의
│   └── index.ts            # 공통 타입
└── middleware.ts            # 인증 라우트 보호
supabase/
└── migrations/
    └── 20260409000000_initial_schema.sql
```

## Vercel 배포

1. [Vercel](https://vercel.com/)에서 GitHub 저장소를 연결합니다.
2. 환경 변수(`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`)를 Vercel 프로젝트 설정에서 추가합니다.
3. 배포를 진행합니다.

## 라이선스

MIT
