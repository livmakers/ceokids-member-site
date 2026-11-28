-- =========================================================
-- CEOキッズアカデミー 加盟教室会員サイト  データベース定義
-- Supabase の「SQL Editor」に貼り付けて1回実行してください。
-- =========================================================

create extension if not exists pgcrypto;

-- ---------- 教室 ----------
create table if not exists public.classrooms (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  name text not null,
  prefecture text,
  address text,
  format text not null default 'both' check (format in ('online','offline','both')),
  operator_name text,
  phone text,
  website text,
  sns text,
  intro text,
  is_active boolean not null default true,
  sort int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- 会員プロフィール（ログインユーザー） ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  role text not null default 'member' check (role in ('admin','member')),
  classroom_id uuid references public.classrooms(id) on delete set null,
  phone text,
  line_id text,                -- 会員が入力するLINE ID（表示・連絡用）
  line_user_id text,           -- LINE公式アカウント連携で自動取得（一斉配信に使用）
  line_link_code text unique default upper(substr(md5(gen_random_uuid()::text),1,6)),
  notify_channel text not null default 'email' check (notify_channel in ('email','line','both')),
  created_at timestamptz not null default now()
);

-- ---------- コース（本部マスタ） ----------
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  target text,
  description text,
  url text,
  sort int not null default 0,
  created_at timestamptz not null default now()
);

-- 教室×コース（本部が登録：契約中／開催中）
create table if not exists public.classroom_courses (
  classroom_id uuid not null references public.classrooms(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  status text not null default 'contracted' check (status in ('contracted','running')),
  started_on date,
  primary key (classroom_id, course_id)
);

-- ---------- 各教室が登録する授業（オンライン／対面／両方） ----------
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  classroom_id uuid not null references public.classrooms(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null,
  title text not null,
  format text not null default 'offline' check (format in ('online','offline','both')),
  target text,
  price text,
  description text,
  created_at timestamptz not null default now()
);

-- ---------- 開催日程（今日から3ヶ月先まで） ----------
create table if not exists public.schedules (
  id uuid primary key default gen_random_uuid(),
  classroom_id uuid not null references public.classrooms(id) on delete cascade,
  lesson_id uuid references public.lessons(id) on delete set null,
  title text not null,
  date date not null,
  start_time time,
  end_time time,
  format text not null default 'offline' check (format in ('online','offline','both')),
  place text,
  capacity int,
  note text,
  created_at timestamptz not null default now()
);
create index if not exists schedules_date_idx on public.schedules(date);

-- ---------- 掲示板 ----------
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references public.profiles(id) on delete set null,
  author_name text,
  category text not null default 'お知らせ',
  title text not null,
  body text not null,
  pinned boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.post_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid references public.profiles(id) on delete set null,
  author_name text,
  body text not null,
  created_at timestamptz not null default now()
);

-- ---------- ノウハウ記事（集客ノウハウ／ノウハウ共有） ----------
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  section text not null check (section in ('marketing','knowhow')),
  category text,
  title text not null,
  summary text,
  body text not null default '',
  attachment_path text,
  attachment_name text,
  published boolean not null default true,
  sort int not null default 0,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- ---------- 子どもの発表の場（ビジネスコンテスト等） ----------
create table if not exists public.stages (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  kind text not null default 'contest' check (kind in ('contest','presentation','event','other')),
  organizer text,
  target text,
  entry_deadline date,
  event_date date,
  place text,
  url text,
  description text,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- SNS発信用素材（ダウンロード資料） ----------
create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'other' check (kind in ('contest','media','brand','other')),
  title text not null,
  description text,
  caption text,                 -- SNS投稿用の例文
  file_path text,
  file_name text,
  external_url text,
  published_on date default current_date,
  created_at timestamptz not null default now()
);

-- ---------- 契約書（本部のみ） ----------
create table if not exists public.contracts (
  id uuid primary key default gen_random_uuid(),
  classroom_id uuid not null references public.classrooms(id) on delete cascade,
  title text not null,
  signed_on date,
  expires_on date,
  file_path text,
  file_name text,
  note text,
  created_at timestamptz not null default now()
);

-- ---------- 本部への問い合わせ ----------
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  classroom_id uuid references public.classrooms(id) on delete set null,
  category text,
  subject text not null,
  body text not null,
  status text not null default 'open' check (status in ('open','done')),
  mail_sent boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- 一斉配信の履歴 ----------
create table if not exists public.broadcasts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  channel text not null check (channel in ('email','line','both','preferred')),
  target_classroom_ids uuid[],      -- null = 全教室
  email_count int default 0,
  line_count int default 0,
  errors text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- =========================================================
-- 権限チェック用の関数
-- =========================================================
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.my_classroom() returns uuid
language sql stable security definer set search_path = public as $$
  select classroom_id from public.profiles where id = auth.uid();
$$;

-- 新規ユーザー作成時にプロフィールを自動作成
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email,'@',1)))
  on conflict (id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- 掲示板の投稿者名を自動で記録（会員同士は他人のメール等を見られないため、表示名だけを保存）
create or replace function public.set_author_name() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  select coalesce(c.name || '｜', case when p.role = 'admin' then '本部｜' else '' end) || coalesce(p.display_name, '')
    into new.author_name
    from public.profiles p left join public.classrooms c on c.id = p.classroom_id
   where p.id = new.author_id;
  return new;
end; $$;
drop trigger if exists posts_author_name on public.posts;
create trigger posts_author_name before insert on public.posts for each row execute function public.set_author_name();
drop trigger if exists comments_author_name on public.post_comments;
create trigger comments_author_name before insert on public.post_comments for each row execute function public.set_author_name();

-- =========================================================
-- 行レベルセキュリティ（誰が何を見られるか）
-- 本部（admin）＝全て / 加盟教室（member）＝必要な範囲のみ
-- =========================================================
alter table public.classrooms enable row level security;
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.classroom_courses enable row level security;
alter table public.lessons enable row level security;
alter table public.schedules enable row level security;
alter table public.posts enable row level security;
alter table public.post_comments enable row level security;
alter table public.articles enable row level security;
alter table public.stages enable row level security;
alter table public.materials enable row level security;
alter table public.contracts enable row level security;
alter table public.inquiries enable row level security;
alter table public.broadcasts enable row level security;

-- 教室：ログイン者は閲覧可、本部は全操作、自教室は一部項目のみ更新可
drop policy if exists classrooms_read on public.classrooms;
create policy classrooms_read on public.classrooms for select to authenticated using (true);
drop policy if exists classrooms_admin on public.classrooms;
create policy classrooms_admin on public.classrooms for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists classrooms_own_update on public.classrooms;
create policy classrooms_own_update on public.classrooms for update to authenticated
  using (id = public.my_classroom()) with check (id = public.my_classroom());
revoke update on public.classrooms from authenticated;
grant update (phone, website, sns, intro) on public.classrooms to authenticated;

-- プロフィール：本人と本部のみ。本人は連絡先項目だけ更新可（権限の書き換え不可）
drop policy if exists profiles_self on public.profiles;
create policy profiles_self on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
drop policy if exists profiles_self_update on public.profiles;
create policy profiles_self_update on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
revoke update on public.profiles from authenticated;
grant update (display_name, phone, line_id, notify_channel) on public.profiles to authenticated;

-- コース・教室コース：閲覧は全員、編集は本部
drop policy if exists courses_read on public.courses;
create policy courses_read on public.courses for select to authenticated using (true);
drop policy if exists courses_admin on public.courses;
create policy courses_admin on public.courses for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists cc_read on public.classroom_courses;
create policy cc_read on public.classroom_courses for select to authenticated using (true);
drop policy if exists cc_admin on public.classroom_courses;
create policy cc_admin on public.classroom_courses for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 授業：閲覧は全員、自教室分は編集可
drop policy if exists lessons_read on public.lessons;
create policy lessons_read on public.lessons for select to authenticated using (true);
drop policy if exists lessons_write on public.lessons;
create policy lessons_write on public.lessons for all to authenticated
  using (classroom_id = public.my_classroom() or public.is_admin())
  with check (classroom_id = public.my_classroom() or public.is_admin());

-- 日程：閲覧は全員、自教室分を今日〜3ヶ月先の範囲で登録可
drop policy if exists schedules_read on public.schedules;
create policy schedules_read on public.schedules for select to authenticated using (true);
drop policy if exists schedules_write on public.schedules;
create policy schedules_write on public.schedules for all to authenticated
  using (classroom_id = public.my_classroom() or public.is_admin())
  with check (
    public.is_admin() or (
      classroom_id = public.my_classroom()
      and date between current_date and (current_date + interval '3 months')::date
    )
  );

-- 掲示板：閲覧・投稿は全員、編集削除は投稿者本人か本部、ピン留めは本部
drop policy if exists posts_read on public.posts;
create policy posts_read on public.posts for select to authenticated using (true);
drop policy if exists posts_insert on public.posts;
create policy posts_insert on public.posts for insert to authenticated with check (author_id = auth.uid() and (pinned = false or public.is_admin()));
drop policy if exists posts_modify on public.posts;
create policy posts_modify on public.posts for delete to authenticated using (author_id = auth.uid() or public.is_admin());
drop policy if exists posts_admin_update on public.posts;
create policy posts_admin_update on public.posts for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists comments_read on public.post_comments;
create policy comments_read on public.post_comments for select to authenticated using (true);
drop policy if exists comments_insert on public.post_comments;
create policy comments_insert on public.post_comments for insert to authenticated with check (author_id = auth.uid());
drop policy if exists comments_delete on public.post_comments;
create policy comments_delete on public.post_comments for delete to authenticated using (author_id = auth.uid() or public.is_admin());

-- 記事・発表の場・素材：公開分は全員閲覧、編集は本部
drop policy if exists articles_read on public.articles;
create policy articles_read on public.articles for select to authenticated using (published or public.is_admin());
drop policy if exists articles_admin on public.articles;
create policy articles_admin on public.articles for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists stages_read on public.stages;
create policy stages_read on public.stages for select to authenticated using (published or public.is_admin());
drop policy if exists stages_admin on public.stages;
create policy stages_admin on public.stages for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists materials_read on public.materials;
create policy materials_read on public.materials for select to authenticated using (true);
drop policy if exists materials_admin on public.materials;
create policy materials_admin on public.materials for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 契約書：本部のみ（加盟教室は自教室分も閲覧不可）
drop policy if exists contracts_admin on public.contracts;
create policy contracts_admin on public.contracts for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 問い合わせ：本人は自分の送信分を閲覧、本部は全件
drop policy if exists inquiries_insert on public.inquiries;
create policy inquiries_insert on public.inquiries for insert to authenticated with check (user_id = auth.uid());
drop policy if exists inquiries_read on public.inquiries;
create policy inquiries_read on public.inquiries for select to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists inquiries_admin on public.inquiries;
create policy inquiries_admin on public.inquiries for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- 配信履歴：本部のみ
drop policy if exists broadcasts_admin on public.broadcasts;
create policy broadcasts_admin on public.broadcasts for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- =========================================================
-- ファイル置き場（Storage）
-- contracts：本部のみ / materials・articles：ログイン者は閲覧、本部がアップロード
-- =========================================================
insert into storage.buckets (id, name, public) values
  ('contracts','contracts',false),
  ('materials','materials',false),
  ('articles','articles',false)
on conflict (id) do nothing;

drop policy if exists storage_contracts_admin on storage.objects;
create policy storage_contracts_admin on storage.objects for all to authenticated
  using (bucket_id = 'contracts' and public.is_admin())
  with check (bucket_id = 'contracts' and public.is_admin());

drop policy if exists storage_shared_read on storage.objects;
create policy storage_shared_read on storage.objects for select to authenticated
  using (bucket_id in ('materials','articles'));

drop policy if exists storage_shared_admin on storage.objects;
create policy storage_shared_admin on storage.objects for all to authenticated
  using (bucket_id in ('materials','articles') and public.is_admin())
  with check (bucket_id in ('materials','articles') and public.is_admin());
