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
-- 加盟教室 初期データ（出典: sys.ceokidsacademy.com/schoolopenlist 2026-11-28取得）
insert into public.classrooms (sort, name, prefecture, address, format, slug) values
  (1, '銀座教室', '東京都', '東京都中央区銀座6-13-9 GIRAC GINZA8F', 'both', 'ginza'),
  (2, 'オンラインつくば校', '茨城県', null, 'online', 'tsukuba'),
  (3, '恵比寿校/SOLTILO GSA 文京区元町校', '東京都', '東京都渋谷区恵比寿4-9-9 恵比寿Kビル5階', 'both', 'ebisu'),
  (4, 'オンライン宇都宮岡本教室', '栃木県', null, 'online', 'utsunomiyaokamoto'),
  (5, 'オンライングローバル未来教室', '秋田県', null, 'online', 'oumekawabe'),
  (6, '直営校六甲教室', '兵庫県', '兵庫県神戸市灘区日尾町2-2-7 西洋建物4F（IGKアフタースクール六甲校内）', 'both', 'rokko'),
  (7, 'オンラインYADORI-BA教室', '東京都', null, 'online', 'yadoriba'),
  (8, '横浜駅東口教室', '神奈川県', '神奈川県横浜市西区高島2丁目11-2', 'both', 'yokohamahigashi'),
  (9, '輝くミライTOKYO西大泉教室', '東京都', '東京都練馬区西大泉5-3-30', 'both', 'nishioizumi'),
  (10, 'アイオライトAro北田辺駅前校/淡路洲本校', '大阪府', '大阪府大阪市東住吉区駒川1-11-15 大伸ビル2階／兵庫県洲本市下加茂1-2-36 1階', 'both', 'ioliteAro'),
  (11, '湘南直営教室', '神奈川県', '神奈川県藤沢市鵠沼石上1-7-8-5F', 'both', 'syonan'),
  (12, 'オンライン太田校', '群馬県', null, 'online', 'ota'),
  (13, 'オンライン三郷中央教室', '埼玉県', null, 'online', 'misatochuo'),
  (14, 'ウォンツ四日市 ときわ・松本校', '三重県', '三重県四日市市西松本町4-17（パソコンカルチャー教室ウォンツ四日市校）', 'both', 'wantsyokkaichi'),
  (15, 'オンライン名古屋教室', '愛知県', null, 'online', 'nagoya'),
  (16, '清水町徳倉かわせみ教室', '静岡県', '静岡県駿東郡清水町徳倉1758-1', 'both', 'shimizuchotokura'),
  (17, '静岡藤枝校', '静岡県', '静岡県藤枝市五十海2-5-3', 'both', 'shizuokafujieda'),
  (18, 'オンラインAGAWA教室', '広島県', null, 'online', 'agawa'),
  (19, 'ユニバス佐世保早岐校', '長崎県', '長崎県佐世保市権常寺一丁目4-20-1-A', 'both', 'hunibassasebohaiki'),
  (20, '明石魚住教室', '兵庫県', '兵庫県明石市魚住町清水137-2 ハリマビル201', 'both', 'akashiuozumi'),
  (21, '五橋校', '宮城県', '宮城県仙台市青葉区五橋1-1-17 仙台ビルディング駅前館9階', 'both', 'itsutsubashi'),
  (22, '名取校', '宮城県', '宮城県名取市手倉田諏訪559-1', 'both', 'natori'),
  (23, 'FLGAロンドンオンライン教室', '海外', null, 'online', 'FLGAlondon'),
  (24, '札幌円山校', '北海道', '北海道札幌市中央区宮の森1条1丁目1-12', 'both', 'sapporomaruyama'),
  (25, 'オンライン神戸北オリーブ教室', '兵庫県', null, 'online', 'takamatsuritsurin'),
  (26, 'ホープス徳島国府校', '徳島県', '徳島県徳島市国府町府中308-1', 'both', 'hopestokushimakokufu'),
  (27, '豊田浄水校', '愛知県', '愛知県豊田市大清水町大清水12-1', 'both', 'toyotajosui'),
  (28, 'オンライン名古屋川名教室', '愛知県', null, 'online', 'nagoyakawana'),
  (29, '海外オンライン直営教室', '海外', null, 'online', 'overseas'),
  (30, '飯田かなえ校（Real selfラボ内）', '長野県', '長野県飯田市鼎中平1908-3', 'both', 'iidakanae'),
  (31, 'オンライン杉並教室', '東京都', null, 'online', 'suginami'),
  (32, '徳島佐古ひとざい教室', '徳島県', '徳島県徳島市佐古六番町11-8 ヒトザイビル3階A', 'both', 'tokushimasakohitozai'),
  (33, 'オンラインスマイルエデュ校', '岐阜県', null, 'online', 'smileedugifu'),
  (34, 'エデュパーク五日市校', '広島県', '広島県広島市佐伯区五日市駅前1-11-13', 'both', 'eduitsukaichi'),
  (35, 'エデュパーク皆実校', '広島県', '広島県広島市南区皆実町5-14-1', 'offline', 'eduminamimachi'),
  (36, 'オンライン ソレイユ教室', '東京都', null, 'online', 'soleil'),
  (37, '辻堂教室', '神奈川県', '神奈川県藤沢市辻堂元町2-10-19', 'both', 'tsujido'),
  (38, '栗東高野 Kazunkey''s English House 教室', '滋賀県', '滋賀県栗東市高野70', 'both', 'rittotakano'),
  (39, 'オンライン板橋成増教室', '東京都', null, 'online', 'itabashinarimasu'),
  (40, 'オンライン八戸小田教室', '青森県', null, 'online', 'hachinohekoda'),
  (41, 'みらいくキッズ逗子校', '神奈川県', '神奈川県逗子市逗子2-1-13', 'both', 'zushi'),
  (42, 'みらいくキッズ葉山校', '神奈川県', '神奈川県三浦郡葉山町一色1537', 'both', 'hayama'),
  (43, 'オンライン岡山教室', '岡山県', null, 'online', 'okayama'),
  (44, 'オンライン熊本教室', '熊本県', null, 'online', 'kumamoto'),
  (45, '愛媛うわじま校', '愛媛県', null, 'online', 'ehimeuwajima'),
  (46, '川越教室', '埼玉県', '埼玉県川越市大袋新田572', 'both', 'kawagoe'),
  (47, 'オンラインハワイ教室', '海外', null, 'online', 'hawaii'),
  (48, 'オンライン大阪和泉中央教室', '大阪府', null, 'online', 'osakaizumichuo'),
  (49, 'オンライン大阪北摂教室', '大阪府', null, 'online', 'osakahokusetsu'),
  (50, 'オンラインわくわく未来教室', '兵庫県', null, 'online', 'kobemotomachi'),
  (51, 'エデュパーク広島駅前本校', '広島県', '広島県広島市南区大須賀町13-6 3F', 'offline', 'hiroshimaekimae'),
  (52, '藤沢校', '神奈川県', '神奈川県藤沢市鵠沼石上1-7-8 ビッグライズビル5F', 'both', 'fujisawa'),
  (53, '長浜校', '滋賀県', '滋賀県長浜市八幡中山町477番地 風の街ビル', 'offline', 'nagahama'),
  (54, '木更津教室', '千葉県', '千葉県木更津市中央1-16-12 サンライズ中央201', 'both', 'kisarazu')
on conflict (slug) do update set name=excluded.name, prefecture=excluded.prefecture, address=excluded.address, format=excluded.format, sort=excluded.sort;
-- コース・ノウハウ・発表の場・発信素材の初期データ
-- 出典: ceokidsacademy.com（トップ／kids_business_contest／media） 2026-11-28取得

insert into public.courses (sort, name, target, url, description) values
 (1,'CEO子ども起業家ベーシックコース','年長〜','https://ceokidsacademy.com/ceo_kids_basic/','人間力とマネー＆ビジネスリテラシーを暮らしの中で身につける'),
 (2,'CEO子ども起業家アドバンスコース','小学3年生〜','https://ceokidsacademy.com/ceo_kids_advance/','ビジネス思考と夢を実現する力を身につける（全48回）'),
 (3,'CEO子ども投資家コース','小学3年生〜','https://ceokidsacademy.com/investment/','投資家思考を育む'),
 (4,'英語ベーシック','','https://ceokidsacademy.com/advance_english/','英語で学ぶ起業家プログラム（基礎）'),
 (5,'英語アドバンス','英検準2級〜','https://ceokidsacademy.com/advance_english/','英語で起業家アドバンスの内容を学ぶ'),
 (6,'CEOお金の基礎コース','','https://ceokidsacademy.com/money/','お金の基礎を学ぶ'),
 (7,'受験対策 学生起業コース','中学生・高校生','https://ceokidsacademy.com/comprehensive/','1年間で学生起業の基礎を学ぶ'),
 (8,'高校生＆大学生の起業講座','高校生・大学生','https://ceokidsacademy.com/high_school_university/','高校生・大学生向けの起業講座'),
 (9,'CEOママアカデミー','保護者（ママ）','https://ceokidsacademy.com/mama_academy/','経営者思考の子育てと家族運営を学ぶ'),
 (10,'CEOパパアカデミー','保護者（パパ）','https://ceokidsacademy.com/papa_academy/','経営者思考の子育てを学ぶ'),
 (11,'学校向けプログラム','学校','https://ceokidsacademy.com/programforschool/','学校への出張授業');

-- ===== 集客ノウハウ（本部が管理画面から本文を追記・差し替えできます） =====
insert into public.articles (section, category, sort, title, summary, body) values
('marketing','全体設計',1,'集客の全体像：体験会から入会までの流れ','教室集客を「知ってもらう→体験→入会→継続」の4段階で整理します。',
'## 4つの段階

1. **知ってもらう**：SNS、チラシ、学校・地域イベント、紹介
2. **体験してもらう**：体験会・説明会への申込み
3. **入会してもらう**：体験当日の保護者面談と案内
4. **続けてもらう**：発表の場（ビジネスコンテスト等）への参加で成長を見える化

## 本部からの追記欄
【本部で追記】各段階の具体的な数値目標・成功教室の事例をここに掲載します。'),
('marketing','SNS',2,'SNS発信の型：週3投稿で「教室の空気」を伝える','授業風景・子どもの発表・メディア掲載の3種類を回すだけで発信が続きます。',
'## 投稿の3本柱

- **授業風景**：子どもが考えている瞬間（顔出しは保護者の同意を必ず取得）
- **成果**：販売体験・発表・コンテスト出場
- **信頼**：メディア掲載・本部からの公式素材（「発信素材」ページからダウンロード）

## 本部からの追記欄
【本部で追記】反応が良かった投稿例、ハッシュタグ例。'),
('marketing','体験会',3,'体験会の進め方テンプレート','当日の流れと、入会につながる保護者説明のポイント。',
'## 当日の流れ（例）

1. 受付・アイスブレイク
2. ミニワーク（子ども）
3. 保護者向け説明（コース・料金・発表の場）
4. 個別相談

## 本部からの追記欄
【本部で追記】台本・配布資料・申込フォーム例。');

-- ===== ノウハウ共有（クラウドファンディング・NISA など） =====
insert into public.articles (section, category, sort, title, summary, body) values
('knowhow','クラウドファンディング',1,'クラウドファンディングのやり方（子ども起業家向け）','企画からリターン発送までの流れと、保護者・教室がサポートするポイント。',
'## クラウドファンディングとは
インターネットで「やりたいこと」を発表し、共感した人から資金を集める仕組みです。

## 主な種類
- **購入型**：支援者に商品や体験を「リターン（お返し）」として届ける。子ども起業家で最も使われる形
- **寄付型**：リターンなし（お礼のみ）
- **融資型・株式型**：お金を借りる／株を渡す形。子どもの企画では通常使いません

## 進め方（購入型）
1. **企画**：誰の、どんな困りごとを解決するか／いくら必要か
2. **サイトを選ぶ**：手数料・審査・未成年の起案ルールを比較
3. **ページを作る**：ストーリー、リターン、目標金額、期間
4. **審査・公開**
5. **告知**：家族・友人・SNS。最初の数日の支援が勢いを作ります
6. **終了後**：お礼とリターン発送、活動報告

## 方式の違い
- **All-or-Nothing**：目標金額に届いた場合のみ成立
- **All-in**：目標未達でも集まった分で実行（実行の約束が必要）

## 注意点
- 未成年の起案は多くのサイトで保護者名義・同意が必要です【要確認：各サイトの最新規約】
- 手数料率はサイト・プランで異なります【要確認：各サイトの最新料金】
- CEOキッズビジネスコンテストでは、ビジネスプラン提出にCAMPFIREの限定公開URLを使う形式が案内されています（第8回募集要項より）'),
('knowhow','NISA',2,'NISAの仕組み（2024年からの新しいNISA）','非課税で投資できる国の制度。保護者向け説明・投資家コースの補足に。',
'## NISAとは
株や投資信託で得た利益に通常かかる税金（約20%）が、かからなくなる国の制度です。

## 2024年からの制度（新NISA）の要点
| 項目 | つみたて投資枠 | 成長投資枠 |
|---|---|---|
| 年間の投資上限 | 120万円 | 240万円 |
| 一生涯の上限 | 合計1,800万円（うち成長投資枠は1,200万円まで） | |
| 非課税の期間 | 無期限 | 無期限 |
| 対象 | 国が定めた基準を満たす投資信託 | 上場株式・投資信託など |

- 2つの枠は併用でき、年間最大360万円
- 売却すると、その分の枠が翌年以降に復活（買ったときの金額ベース）
- 口座を開けるのは日本に住む18歳以上

## 子どもとNISA
- 子ども向けの「ジュニアNISA」は2023年末で新規の投資が終了しています
- 未成年への拡充は税制改正で議論されています【要確認：最新の税制改正の内容と開始時期】

## 授業での伝え方（例）
「お金に働いてもらう」「長く・コツコツ・分けて」の3つのキーワードで説明すると、子どもにも伝わりやすくなります。

※本ページは制度の説明であり、特定の商品をすすめるものではありません。');

-- ===== 子どもの発表の場 =====
insert into public.stages (title, kind, organizer, target, entry_deadline, event_date, place, url, description) values
('第8回 CEOキッズビジネスコンテスト2026','contest','株式会社CEOキッズアカデミー',
 '子ども起業家アドバンスコース全48回修了生／高校生＆大学生の起業講座修了生など（応募時22歳以下）',
 '2026-07-28','2026-09-05','港区産業振興センター 11階 小ホール','https://ceokidsacademy.com/kids_business_contest/',
 'ビジネスプランを発表し最優秀者を決める年1回のコンテスト。予選は全国の認定講師・株主の投票、決勝は経営者・投資家・株主等が審査。最優秀賞はハワイビジネス研修（往復航空券）とクラウドファンディング集客支援（募集要項記載）。');

-- ===== SNS発信用素材（ファイルは管理画面からアップロード） =====
insert into public.materials (kind, title, description, caption, external_url, published_on) values
('contest','第8回CEOキッズビジネスコンテスト 結果発表','本部の結果発表ページ','CEOキッズアカデミー全国の子ども起業家が挑んだ「第8回CEOキッズビジネスコンテスト」の結果が発表されました！ #CEOキッズアカデミー #子ども起業家','https://ceokidsacademy.com/bizcon8th/','2026-09-09'),
('media','タイ公共放送 Thai PBS「Duhiru」取材','2026年2月22日取材','CEOキッズアカデミーがタイの公共放送 Thai PBS の取材を受けました。 #CEOキッズアカデミー','https://ceokidsacademy.com/media/','2026-02-28'),
('media','TBS「THE TIME,」全国！中高生ニュース 出演','2025年9月3日放送（2024ビジコン優勝者）','CEOキッズアカデミーの受講生がTBS「THE TIME,」に出演しました。 #CEOキッズアカデミー','https://ceokidsacademy.com/media/','2025-09-03'),
('media','NHK Eテレ「沼にハマってきいてみた」出演','受講生（中学生）が出演','CEOキッズアカデミーの受講生がNHK Eテレに出演しました。 #CEOキッズアカデミー','https://ceokidsacademy.com/media/','2025-07-02'),
('media','フジテレビ「めざましテレビ」放送','恵比寿校の授業風景','フジテレビ「めざましテレビ」でCEOキッズアカデミーの授業が紹介されました。 #CEOキッズアカデミー','https://ceokidsacademy.com/media/','2025-06-13'),
('media','名古屋テレビ「ドデスカ+」特集','2025年2月12日放送','名古屋テレビ「ドデスカ+」でCEOキッズアカデミーの受講生が特集されました。 #CEOキッズアカデミー','https://ceokidsacademy.com/media/','2025-02-14');

-- ===== 掲示板の最初の投稿 =====
insert into public.posts (category, title, body, pinned) values
('お知らせ','会員サイトを開設しました',E'加盟教室の皆さま\n\n本部からの連絡事項、集客ノウハウ、SNS発信用素材をこのサイトに集約します。\nまずは「自教室」ページで連絡先・LINE連携・授業・開催日程の登録をお願いします。',true);
