-- 학생 관리 시스템 초기 스키마

-- 학생 정보
create table if not exists public.students (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  student_number text not null unique,
  grade integer not null check (grade between 1 and 6),
  class_number integer not null check (class_number between 1 and 20),
  gender text not null check (gender in ('male', 'female')),
  birth_date date,
  phone text,
  parent_phone text,
  address text,
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 출결 기록
create table if not exists public.attendance (
  id uuid default gen_random_uuid() primary key,
  student_id uuid references public.students(id) on delete cascade not null,
  date date not null default current_date,
  status text not null check (status in ('present', 'absent', 'late', 'early_leave', 'approved_absent')),
  reason text,
  created_at timestamptz default now(),
  unique(student_id, date)
);

-- 시간표
create table if not exists public.schedules (
  id uuid default gen_random_uuid() primary key,
  day_of_week integer not null check (day_of_week between 1 and 5),
  period integer not null check (period between 1 and 9),
  subject text not null,
  teacher_id uuid references auth.users(id) on delete cascade not null,
  classroom text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(day_of_week, period, teacher_id)
);

-- 자리 배치
create table if not exists public.seating (
  id uuid default gen_random_uuid() primary key,
  student_id uuid references public.students(id) on delete cascade not null,
  row_number integer not null,
  column_number integer not null,
  effective_date date not null default current_date,
  created_at timestamptz default now()
);

-- 상담 기록
create table if not exists public.counseling (
  id uuid default gen_random_uuid() primary key,
  student_id uuid references public.students(id) on delete cascade not null,
  teacher_id uuid references auth.users(id) on delete cascade not null,
  counseling_date date not null default current_date,
  type text not null check (type in ('academic', 'career', 'personal', 'family', 'other')),
  content text not null,
  follow_up text,
  is_confidential boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 업무 관리
create table if not exists public.tasks (
  id uuid default gen_random_uuid() primary key,
  teacher_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  description text,
  due_date date,
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high', 'urgent')),
  status text not null default 'todo' check (status in ('todo', 'in_progress', 'done', 'cancelled')),
  category text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- updated_at 자동 갱신 함수
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- updated_at 트리거 설정
create trigger set_updated_at before update on public.students
  for each row execute function public.handle_updated_at();

create trigger set_updated_at before update on public.schedules
  for each row execute function public.handle_updated_at();

create trigger set_updated_at before update on public.counseling
  for each row execute function public.handle_updated_at();

create trigger set_updated_at before update on public.tasks
  for each row execute function public.handle_updated_at();

-- Row Level Security 활성화
alter table public.students enable row level security;
alter table public.attendance enable row level security;
alter table public.schedules enable row level security;
alter table public.seating enable row level security;
alter table public.counseling enable row level security;
alter table public.tasks enable row level security;

-- RLS 정책: 인증된 사용자만 접근 가능
create policy "인증된 사용자는 학생 정보에 접근 가능" on public.students
  for all using (auth.role() = 'authenticated');

create policy "인증된 사용자는 출결 정보에 접근 가능" on public.attendance
  for all using (auth.role() = 'authenticated');

create policy "인증된 사용자는 시간표에 접근 가능" on public.schedules
  for all using (auth.role() = 'authenticated');

create policy "인증된 사용자는 자리 배치에 접근 가능" on public.seating
  for all using (auth.role() = 'authenticated');

create policy "본인이 작성한 상담 기록에 접근 가능" on public.counseling
  for all using (auth.uid() = teacher_id);

create policy "본인의 업무만 접근 가능" on public.tasks
  for all using (auth.uid() = teacher_id);
