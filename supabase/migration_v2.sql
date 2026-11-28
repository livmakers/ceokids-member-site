-- =========================================================
-- v2 追加分（2026-11-28）：教室の詳細項目・コース画像・Q&A回答集・実施報告
-- 何度実行しても安全です
-- =========================================================
alter table public.classrooms add column if not exists region text;
alter table public.classrooms add column if not exists postal_code text;
alter table public.classrooms add column if not exists access text;
alter table public.classrooms add column if not exists hours text;
alter table public.classrooms add column if not exists teacher_name text;
alter table public.classrooms add column if not exists map_url text;
alter table public.classrooms add column if not exists detail_url text;
grant update (phone, website, sns, intro, hours, access, teacher_name) on public.classrooms to authenticated;

alter table public.courses add column if not exists image_url text;
alter table public.courses add column if not exists code text unique;

-- ---------- Q&A回答集（生徒・保護者からの質問と答え） ----------
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  category text not null default 'その他',
  question text not null,
  answer text not null default '',
  source text not null default 'classroom' check (source in ('official','classroom')),
  author_id uuid references public.profiles(id) on delete set null,
  author_name text,
  published boolean not null default true,
  sort int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.faqs enable row level security;
drop trigger if exists faqs_author_name on public.faqs;
create trigger faqs_author_name before insert on public.faqs for each row execute function public.set_author_name();
drop policy if exists faqs_read on public.faqs;
create policy faqs_read on public.faqs for select to authenticated using (published or author_id = auth.uid() or public.is_admin());
drop policy if exists faqs_insert on public.faqs;
create policy faqs_insert on public.faqs for insert to authenticated with check (author_id = auth.uid() and (source = 'classroom' or public.is_admin()));
drop policy if exists faqs_update on public.faqs;
create policy faqs_update on public.faqs for update to authenticated using (author_id = auth.uid() or public.is_admin()) with check (author_id = auth.uid() or public.is_admin());
drop policy if exists faqs_delete on public.faqs;
create policy faqs_delete on public.faqs for delete to authenticated using (author_id = auth.uid() or public.is_admin());

-- ---------- 実施報告・保護者アンケート・生徒の感想文 ----------
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('curriculum','survey','essay')),
  classroom_id uuid references public.classrooms(id) on delete set null,
  course_id uuid references public.courses(id) on delete set null,
  author_id uuid references public.profiles(id) on delete set null,
  author_name text,
  title text not null,
  held_on date,
  body text not null default '',
  attachment_path text,
  attachment_name text,
  created_at timestamptz not null default now()
);
create index if not exists reports_kind_idx on public.reports (kind, created_at desc);
alter table public.reports enable row level security;
drop trigger if exists reports_author_name on public.reports;
create trigger reports_author_name before insert on public.reports for each row execute function public.set_author_name();
drop policy if exists reports_read on public.reports;
create policy reports_read on public.reports for select to authenticated using (true);
drop policy if exists reports_insert on public.reports;
create policy reports_insert on public.reports for insert to authenticated
  with check (author_id = auth.uid() and (classroom_id = public.my_classroom() or public.is_admin()));
drop policy if exists reports_delete on public.reports;
create policy reports_delete on public.reports for delete to authenticated using (author_id = auth.uid() or public.is_admin());

insert into storage.buckets (id, name, public) values ('reports','reports',false) on conflict (id) do nothing;
drop policy if exists storage_reports_read on storage.objects;
create policy storage_reports_read on storage.objects for select to authenticated using (bucket_id = 'reports');
drop policy if exists storage_reports_insert on storage.objects;
create policy storage_reports_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'reports' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists storage_reports_delete on storage.objects;
create policy storage_reports_delete on storage.objects for delete to authenticated
  using (bucket_id = 'reports' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));
