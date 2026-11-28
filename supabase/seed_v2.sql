-- v2 データ（2026-11-28 取得：sys.ceokidsacademy.com/schoolopenlist・各教室ページ、ceokidsacademy.com/course/・/qanda/、本部資料00〜09）
-- migration_v2.sql の後に実行してください。何度実行しても同じ結果になります。

-- ===== コース =====
update public.courses set code='b' where code is null and name in ('CEO子ども起業家ベーシックコース','CEO子ども起業家ベーシックコース');
insert into public.courses (code, sort, name, target, description, url, image_url) select 'b',1,'CEO子ども起業家ベーシックコース','年長〜','人間力と、マネー＆ビジネスリテラシーを暮らしの中で身につける','https://ceokidsacademy.com/ceo_kids_basic/','https://ceokidsacademy.com/wp-content/uploads/2023/02/TOP%E3%82%B3%E3%83%BC%E3%82%B9%E4%B8%80%E8%A6%A7_%E3%83%99%E3%83%BC%E3%82%B7%E3%83%83%E3%82%AF%E7%94%BB%E5%83%8F24124050_m-1.jpg' where not exists (select 1 from public.courses where code='b');
update public.courses set sort=1, name='CEO子ども起業家ベーシックコース', target='年長〜', description='人間力と、マネー＆ビジネスリテラシーを暮らしの中で身につける', url='https://ceokidsacademy.com/ceo_kids_basic/', image_url='https://ceokidsacademy.com/wp-content/uploads/2023/02/TOP%E3%82%B3%E3%83%BC%E3%82%B9%E4%B8%80%E8%A6%A7_%E3%83%99%E3%83%BC%E3%82%B7%E3%83%83%E3%82%AF%E7%94%BB%E5%83%8F24124050_m-1.jpg' where code='b';
update public.courses set code='a' where code is null and name in ('CEO子ども起業家アドバンスコース','CEO子ども起業家アドバンスコース');
insert into public.courses (code, sort, name, target, description, url, image_url) select 'a',2,'CEO子ども起業家アドバンスコース','小学校3年生〜','ビジネス思考の基礎と、夢を実現するための力を身につける','https://ceokidsacademy.com/ceo_kids_advance/','https://ceokidsacademy.com/wp-content/uploads/2023/01/advance-sm.jpeg' where not exists (select 1 from public.courses where code='a');
update public.courses set sort=2, name='CEO子ども起業家アドバンスコース', target='小学校3年生〜', description='ビジネス思考の基礎と、夢を実現するための力を身につける', url='https://ceokidsacademy.com/ceo_kids_advance/', image_url='https://ceokidsacademy.com/wp-content/uploads/2023/01/advance-sm.jpeg' where code='a';
update public.courses set code='m' where code is null and name in ('CEOお金の基礎コース','CEOお金の基礎コース');
insert into public.courses (code, sort, name, target, description, url, image_url) select 'm',3,'CEOお金の基礎コース','小学校3年生〜','お金を持ったら身につけておきたい、お金を味方にする基礎を学ぶ','https://ceokidsacademy.com/money/','https://ceokidsacademy.com/wp-content/themes/ceokidsacademy/img/money_thumb.jpg' where not exists (select 1 from public.courses where code='m');
update public.courses set sort=3, name='CEOお金の基礎コース', target='小学校3年生〜', description='お金を持ったら身につけておきたい、お金を味方にする基礎を学ぶ', url='https://ceokidsacademy.com/money/', image_url='https://ceokidsacademy.com/wp-content/themes/ceokidsacademy/img/money_thumb.jpg' where code='m';
update public.courses set code='i' where code is null and name in ('CEO子ども投資家コース','CEO子ども投資家コース');
insert into public.courses (code, sort, name, target, description, url, image_url) select 'i',4,'CEO子ども投資家コース','小学校3年生〜','大人になっても役立つ投資家思考を育み、自立した人生を送れる力を身につける','https://ceokidsacademy.com/investment/','https://ceokidsacademy.com/wp-content/themes/ceokidsacademy/img/investment_thumb.png' where not exists (select 1 from public.courses where code='i');
update public.courses set sort=4, name='CEO子ども投資家コース', target='小学校3年生〜', description='大人になっても役立つ投資家思考を育み、自立した人生を送れる力を身につける', url='https://ceokidsacademy.com/investment/', image_url='https://ceokidsacademy.com/wp-content/themes/ceokidsacademy/img/investment_thumb.png' where code='i';
update public.courses set code='eb' where code is null and name in ('英語ベーシック','CEO子ども起業家ベーシックコース 英語プログラム');
insert into public.courses (code, sort, name, target, description, url, image_url) select 'eb',5,'CEO子ども起業家ベーシックコース 英語プログラム','年長〜','人間力とマネー＆ビジネスリテラシーを"英語"で学び、暮らしの中で身につける','https://ceokidsacademy.com/basic_english/','https://ceokidsacademy.com/wp-content/uploads/2025/05/basic_eng-e1747971654267.png' where not exists (select 1 from public.courses where code='eb');
update public.courses set sort=5, name='CEO子ども起業家ベーシックコース 英語プログラム', target='年長〜', description='人間力とマネー＆ビジネスリテラシーを"英語"で学び、暮らしの中で身につける', url='https://ceokidsacademy.com/basic_english/', image_url='https://ceokidsacademy.com/wp-content/uploads/2025/05/basic_eng-e1747971654267.png' where code='eb';
update public.courses set code='ea' where code is null and name in ('英語アドバンス','CEO子ども起業家アドバンスコース 英語プログラム');
insert into public.courses (code, sort, name, target, description, url, image_url) select 'ea',6,'CEO子ども起業家アドバンスコース 英語プログラム','小学校3年生〜','ビジネス思考の基礎と、夢を実現するための力を"英語"で身につける','https://ceokidsacademy.com/advance_english/','https://ceokidsacademy.com/wp-content/themes/ceokidsacademy/img/ad_eng_thumb.png' where not exists (select 1 from public.courses where code='ea');
update public.courses set sort=6, name='CEO子ども起業家アドバンスコース 英語プログラム', target='小学校3年生〜', description='ビジネス思考の基礎と、夢を実現するための力を"英語"で身につける', url='https://ceokidsacademy.com/advance_english/', image_url='https://ceokidsacademy.com/wp-content/themes/ceokidsacademy/img/ad_eng_thumb.png' where code='ea';
update public.courses set code='cs' where code is null and name in ('受験対策 学生起業コース','受験対策 学生起業コース');
insert into public.courses (code, sort, name, target, description, url, image_url) select 'cs',7,'受験対策 学生起業コース','中学生・高校生','国内外の名門校に合格した起業家育成プログラム。１年間で学生起業が基礎から学べます。','https://ceokidsacademy.com/comprehensive/','https://ceokidsacademy.com/wp-content/uploads/2026/06/thumb.png' where not exists (select 1 from public.courses where code='cs');
update public.courses set sort=7, name='受験対策 学生起業コース', target='中学生・高校生', description='国内外の名門校に合格した起業家育成プログラム。１年間で学生起業が基礎から学べます。', url='https://ceokidsacademy.com/comprehensive/', image_url='https://ceokidsacademy.com/wp-content/uploads/2026/06/thumb.png' where code='cs';
update public.courses set code='h' where code is null and name in ('高校生＆大学生の起業講座','高校生&大学生のための起業講座');
insert into public.courses (code, sort, name, target, description, url, image_url) select 'h',8,'高校生&大学生のための起業講座','高校生・大学生','自分のビジネスプランを考えながら短期間で起業センスを身につける','https://ceokidsacademy.com/high_school_university/','https://ceokidsacademy.com/wp-content/uploads/2023/01/hsu-sm.jpg' where not exists (select 1 from public.courses where code='h');
update public.courses set sort=8, name='高校生&大学生のための起業講座', target='高校生・大学生', description='自分のビジネスプランを考えながら短期間で起業センスを身につける', url='https://ceokidsacademy.com/high_school_university/', image_url='https://ceokidsacademy.com/wp-content/uploads/2023/01/hsu-sm.jpg' where code='h';
update public.courses set code='mm' where code is null and name in ('CEOママアカデミー','CEOママアカデミー');
insert into public.courses (code, sort, name, target, description, url, image_url) select 'mm',9,'CEOママアカデミー','ママ','経営者思考の子育てと、親子で自立できる右肩上がりの家族運営を学ぶ','https://ceokidsacademy.com/mama_academy/','https://ceokidsacademy.com/wp-content/uploads/2023/02/mama06-1-scaled.jpeg' where not exists (select 1 from public.courses where code='mm');
update public.courses set sort=9, name='CEOママアカデミー', target='ママ', description='経営者思考の子育てと、親子で自立できる右肩上がりの家族運営を学ぶ', url='https://ceokidsacademy.com/mama_academy/', image_url='https://ceokidsacademy.com/wp-content/uploads/2023/02/mama06-1-scaled.jpeg' where code='mm';
update public.courses set code='pp' where code is null and name in ('CEOパパアカデミー','CEOパパアカデミー');
insert into public.courses (code, sort, name, target, description, url, image_url) select 'pp',10,'CEOパパアカデミー','パパ','アメリカ富裕層の父親が行っている子育てのエッセンスを学ぶ','https://ceokidsacademy.com/papa_academy/','https://ceokidsacademy.com/wp-content/uploads/2023/01/STEAM07.jpeg' where not exists (select 1 from public.courses where code='pp');
update public.courses set sort=10, name='CEOパパアカデミー', target='パパ', description='アメリカ富裕層の父親が行っている子育てのエッセンスを学ぶ', url='https://ceokidsacademy.com/papa_academy/', image_url='https://ceokidsacademy.com/wp-content/uploads/2023/01/STEAM07.jpeg' where code='pp';
insert into public.courses (code, sort, name, target, description, url, image_url) select 'oy',11,'初めての親子起業講座','親子','親子起業と親がするべき準備を、豊富なビジネスアイデアとともに学ぶ','https://ceokidsacademy.teachable.com/p/oyakokigyo','https://ceokidsacademy.com/wp-content/uploads/2023/02/015-scaled.jpg' where not exists (select 1 from public.courses where code='oy');
update public.courses set sort=11, name='初めての親子起業講座', target='親子', description='親子起業と親がするべき準備を、豊富なビジネスアイデアとともに学ぶ', url='https://ceokidsacademy.teachable.com/p/oyakokigyo', image_url='https://ceokidsacademy.com/wp-content/uploads/2023/02/015-scaled.jpg' where code='oy';
insert into public.courses (code, sort, name, target, description, url, image_url) select 'pc',12,'CEOペアレンツ倶楽部','ママ・パパ','最新のグローバル教育を知りたいママ達へ','https://ceo-parents.teachable.com/p/parentsclub/','https://ceokidsacademy.com/wp-content/uploads/2023/02/3284972_s.jpg' where not exists (select 1 from public.courses where code='pc');
update public.courses set sort=12, name='CEOペアレンツ倶楽部', target='ママ・パパ', description='最新のグローバル教育を知りたいママ達へ', url='https://ceo-parents.teachable.com/p/parentsclub/', image_url='https://ceokidsacademy.com/wp-content/uploads/2023/02/3284972_s.jpg' where code='pc';
update public.courses set code='sch' where code is null and name in ('学校向けプログラム','学校向けプログラム');
insert into public.courses (code, sort, name, target, description, url, image_url) select 'sch',13,'学校向けプログラム','学校','学校への出張授業','https://ceokidsacademy.com/programforschool/',null where not exists (select 1 from public.courses where code='sch');
update public.courses set sort=13, name='学校向けプログラム', target='学校', description='学校への出張授業', url='https://ceokidsacademy.com/programforschool/', image_url=null where code='sch';

-- ===== 教室（公式の教室一覧・各教室ページより。電話・住所・講座・講師など） =====
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('shimizuchotokura',1,'清水町徳倉かわせみ教室','中部','静岡県','411-0917','静岡県駿東郡清水町徳倉1758-1','JR三島駅から車で１５分','090-6473-6934','平日12時～19時（電話受付時間）　土日祝10時～17時','both','小泉 栄作','https://maps.app.goo.gl/af9hn6wriZJsHwYZ8',null,'https://www.instagram.com/ceokids_shimizu','CEOキッズアカデミーオリジナルの起業教育プログラムで、親子のビジネスマインドを育成します。
マネーリテラシーを子ども時代から育むことで、お子さんの未来の選択肢を豊かにできます。
清水町徳倉かわせみ教室は対面授業では少人数で行います。','https://sys.ceokidsacademy.com/schoolopendetail/shimizuchotokura',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='shimizuchotokura');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='shimizuchotokura' and k.code in ('m','i');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('utsunomiyaokamoto',2,'オンライン宇都宮岡本教室','関東','栃木県',null,null,null,null,'土日祝に頂いたお問い合わせは翌営業日にご返信します。','online','根本 康司',null,null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します。
大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です。
授業では他の生徒の意見を聞き、いいところを伝える手法を実施しているので、自己肯定感がUPします。
全レッスンを修了しビジネス検定合格した生徒には、賞状をプレゼントします！！
受講した生徒の保護者からも「学ばせてよかった！」の声をたくさんいただいております。
最後は子どもがビジネスコンテストで発表できるまで成長！優勝者はハワイホームステイ特典あり。','https://sys.ceokidsacademy.com/schoolopendetail/utsunomiyaokamoto',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='utsunomiyaokamoto');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='utsunomiyaokamoto' and k.code in ('a');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('tsukuba',3,'オンラインつくば校','関東','茨城県',null,null,null,null,'土日祝・休業日に頂いたお問い合わせには、翌営業日以降３日以内に折り返しご連絡いたします。','online','和田 浩子',null,'https://tuatara-zr1d1r.my.canva.site/',null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、親子のビジネスマインドを育成します。
子ども達の発表の場としてCEOキッズビジネスコンテストを毎年開催！優勝者にはハワイ研修の副賞も。
オンラインクラスでは全国・海外から生徒が学んでいます。異年齢での交流が良い刺激となります。
つくば校イベント　「１日社長体験！」
＼＼「未来への一歩」を一緒に踏み出しませんか！／／
１１月３日、文化の日にイベント開催しました！','https://sys.ceokidsacademy.com/schoolopendetail/tsukuba',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='tsukuba');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='tsukuba' and k.code in ('b','a');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('senryaku',4,'ママの家庭戦略オンライン教室','中部','岐阜県',null,null,null,null,'ご連絡をいただいた場合2日以内に返信します。','online','不破真智子',null,null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、親子のビジネスマインドを育成します。
日米での起業と5000万円投資した子育て経験を元に作られたママアカデミーは全てのママ必聴講座
日本・海外での多数のセミナーで大人気講師のイゲット千恵子が各種プログラムを開発しました','https://sys.ceokidsacademy.com/schoolopendetail/senryaku',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='senryaku');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='senryaku' and k.code in ('mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('yokohamahigashi',5,'横浜駅東口教室','関東','神奈川県','220-0011','神奈川県横浜市西区高島２丁目１１−２','横浜駅徒歩2分','09058417693','平日12時〜20時（電話受付時間）','both','後藤大志','https://maps.app.goo.gl/ogPJWkDXB5HiYVeb6','https://ehonlcconnect.site/5',null,'説明会の様子です
オンラインクラスでは全国・海外から生徒が学んでいます。異年齢での交流が良い刺激となります。','https://sys.ceokidsacademy.com/schoolopendetail/yokohamahigashi',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='yokohamahigashi');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='yokohamahigashi' and k.code in ('a');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('ebisu',6,'恵比寿校／SOLTILO GSA 文京区元町校','関東','東京都','150-0013','東京都渋谷区恵比寿4-9-9 恵比寿Kビル５階','JR恵比寿駅東口徒歩3分',null,'平日10:00-18:00（教室受付時間）','both','永田 智睦','https://maps.app.goo.gl/xyXj6h4DhBi4shrE7','https://ceo.hp.peraichi.com/ceokidsacademyebisu',null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です
恵比寿校講師/永田 絵理子
恵比寿校講師/安田 千穂
アドバンスコース対面クラスの様子♪
テレビの取材が入りました♪','https://sys.ceokidsacademy.com/schoolopendetail/ebisu',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='ebisu');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='ebisu' and k.code in ('b','a','m','i','h');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('ginza',7,'銀座教室','関東','東京都','104-0061','東京都中央区銀座6-13-9 GIRAC GINZA8F','東京メトロ銀座線 銀座 徒歩4分 / 東京メトロ日比谷線 銀座 徒歩4分 / 東京メトロ丸ノ内線 銀座 徒歩4分','03-6894-5738','平日10時〜17時（電話受付時間）土日祝に頂いたお問合せには、翌営業日以降に折り返しご連絡いたします。','both','大澤 めぐ美','https://maps.app.goo.gl/yRBT7CpERN4uA84t8',null,'https://www.instagram.com/ceo_kids_academy_ginza','CEOキッズアカデミーオリジナルの起業教育プログラムで、親子のビジネスマインドを育成します。
子ども達の発表の場としてCEOキッズビジネスコンテストを毎年開催！優勝者にはハワイ研修の副賞も。
オンラインクラスでは全国・海外から生徒が学んでいます。異年齢での交流が良い刺激となります。','https://sys.ceokidsacademy.com/schoolopendetail/ginza',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='ginza');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='ginza' and k.code in ('b','a','h','mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('misatochuo',8,'オンライン三郷中央教室','関東','埼玉県',null,null,null,null,'平日10時～19時（電話受付時間）土日祝に頂いたお問合せには、翌営業日以降に折り返しご連絡いたします。','online','今野賢一郎',null,null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します','https://sys.ceokidsacademy.com/schoolopendetail/misatochuo',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='misatochuo');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='misatochuo' and k.code in ('a');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('shizuokafujieda',9,'静岡藤枝校','中部','静岡県','426-0015','静岡県藤枝市五十海2-5-3','JR藤枝駅より車で15分','090-7914-8469','フォームからのお問い合わせには原則24時間以内に返信いたします。','both','きゅうご',null,'https://hajikel.com/ceo/',null,'CEOキッズ独自の起業家教育で、考える力と行動する力を育てます
小3以上対象。自分のアイデアを形にし、伝える力を育てます
ビジネス・金融の専門性を持つ、Nagisa（なぎさ）先生','https://sys.ceokidsacademy.com/schoolopendetail/shizuokafujieda',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='shizuokafujieda');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='shizuokafujieda' and k.code in ('a','h');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('ota',10,'オンライン太田校','関東','群馬県',null,null,null,null,'9:00-21:00（教室受付時間）','online','小林 由起子',null,null,'https://www.instagram.com/ceokidsacademy_ota','子どもの自立を促し家事を楽にしましょう！
人間力×ビジネスリテラシー×マネーリテラシーを育む「子ども起業家ベーシックコース」は年長から学べる！
思考力と行動力を身につけることが今後の将来に本当に役に立ちます！AO入試総合型選抜試験にも使えます！
インスタでは「子育てお話会」などのオンラインイベントや対面イベントも発信中！
英語ベーシック講座の様子です
マインクラフトで自分のお店の設計図を作って説明してくれました','https://sys.ceokidsacademy.com/schoolopendetail/ota',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='ota');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='ota' and k.code in ('b','a','eb','h');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('oumekawabe',11,'オンライングローバル未来教室','北海道・東北','秋田県',null,null,null,null,'8:00～17:00（お問合せ受付時間）','online','小笹 洋子',null,null,'https://www.facebook.com/profile.php','CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します！
授業後は毎回楽しかったとニコニコですの親御さんからの嬉しい声多数！！
生徒さんからの嬉しい手紙！生徒さんの個性を伸ばす愛の教育がモットー！
楽しく学びながら、お金・考える力・伝える力を育てます。
保護者様も一緒に学べる家庭ごとよくするプログラム！ベーシックでは地頭と観察眼を育てます。
アメリカで学んだ子育てをもとに、CEOキッズアカデミーの教えを3児の家庭で実践する講師が担当','https://sys.ceokidsacademy.com/schoolopendetail/oumekawabe',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='oumekawabe');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='oumekawabe' and k.code in ('b','a','m','i','h','mm');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('rokko',12,'直営校六甲教室','近畿','兵庫県','657-0029','兵庫県神戸市灘区日尾町2-2-7 西洋建物4F（IGKアフタースクール六甲校 内）','JR「六甲道」駅より徒歩5分 / 阪急「六甲」駅より徒歩6分','078-862-1104（IGK神戸）','平日 8:00-19:00（電話受付時間）','both','野崎 智世','https://goo.gl/maps/dHLkqREEGmWhrf9s8',null,'https://www.instagram.com/ceo_kidsacademy_rokko/','14歳！クラウドファンディング目標の275%達成
第7回CEOキッズビジネスコンテスト優勝
【W受賞】国連関連機関のWIPOのスピーチコンテスト、クラウドファンディング目標達成
国連関連機関のWIPOのスピーチコンテストでファイナリストに選ばれました。
第５回CEOキッズビジネスコンテストで見事２位を受賞！大勢の大人の前で素晴らしいアピールでした。
子ども達の一人ひとりの個性を伸ばし、生きる力を身につけるため全力でサポートします！','https://sys.ceokidsacademy.com/schoolopendetail/rokko',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='rokko');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='rokko' and k.code in ('b','a','h','mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('yadoriba',13,'オンラインYADORI-BA教室','関東','東京都',null,null,null,null,'問合せ対応可能時間：午前中','online','YADORI-BA教室の講師',null,'https://www.ekiten.jp/shop_41646853/',null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、親子のビジネスマインドを育成します。
子ども達の発表の場としてCEOキッズビジネスコンテストを毎年開催！優勝者にはハワイ研修の副賞も。
オンラインクラスでは全国・海外から生徒が学んでいます。異年齢での交流が良い刺激となります。
自分のお店を開こう！
YADORI-BAは不登校支援に取り組みます☆','https://sys.ceokidsacademy.com/schoolopendetail/yadoriba',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='yadoriba');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='yadoriba' and k.code in ('a');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('nishioizumi',14,'輝くミライTOKYO西大泉教室','関東','東京都','178-0065','東京都練馬区西大泉5-3-30',null,null,'平日9：00～14：30','both','古谷 真理子',null,null,'https://www.instagram.com/mariko_kosodate_/',null,'https://sys.ceokidsacademy.com/schoolopendetail/nishioizumi',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='nishioizumi');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='nishioizumi' and k.code in ('a','m','i','mm');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('ioliteAro',15,'アイオライトAro北田辺駅前校／淡路洲本校','近畿','大阪府','546-0043','大阪府大阪市東住吉区駒川1-11-15 大伸ビル2階（北田辺駅前校）／兵庫県洲本市下加茂1-2-36 1階（淡路洲本校）','北田辺駅前校：近鉄南大阪線北田辺駅から徒歩3分 / 淡路洲本校：淡路交通バス停「宇山」から徒歩13分','北田辺駅前校：06-6770-5515／淡路洲本校：0120-04-6678','北田辺駅前校：平日10時〜18時※土日祝を除く／淡路洲本校：10時〜18時※日曜日を除く','both','髙田一輝','https://maps.app.goo.gl/JxyBHrLhAy4XoaVC7',null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、親子のビジネスマインドを育成します。
子ども達の発表の場としてCEOキッズビジネスコンテストを毎年開催！優勝者にはハワイ研修の副賞も。
オンラインクラスでは全国・海外から生徒が学んでいます。異年齢での交流が良い刺激となります。','https://sys.ceokidsacademy.com/schoolopendetail/ioliteAro',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='ioliteAro');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='ioliteAro' and k.code in ('b','a','ea','m','i','h','mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('syonan',16,'湘南直営教室','関東','神奈川県','251-0025','神奈川県藤沢市鵠沼石上1-7-8-5F',null,'0466-96-0353','9:00-17:00（電話受付時間）','both','CEOキッズアカデミー代表 イゲット 千恵子','https://share.google/1awV62zeREjI7slON',null,'https://www.instagram.com/ceo_kids_academy/','イゲット千恵子による保護者向けセミナーは「迷いがなくなる！」と日本全国・海外でも大好評
イゲットが直接講師を行うのは不定期です。募集時はお見逃しなく！
2020年にスタートした「CEOママアカデミー」第1期受講生の皆さんと
日本のママの子育て方針を経営者思考にアップデートするため書いた2冊の著書が好評
日本の子ども達には小さいうちから海外へのハードルを下げて活躍してほしいと願っています
ハワイから日本への帰国時には子ども達とのイベントや授業を不定期開催','https://sys.ceokidsacademy.com/schoolopendetail/syonan',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='syonan');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='syonan' and k.code in ('b','a','eb','ea','m','i','h','mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('nagoya',17,'オンライン名古屋教室','中部','愛知県',null,null,null,null,'平日10:00-18:00','online','山本 真寿美',null,null,'https://www.instagram.com/masumi_kids_mama','多様性の時代！子ども達一人一人の個性を潰さず伸ばしながら学べる環境を大切にしています。
自分のアイデアをアウトプットしていきます。
学校では教えないような内容ばかり！(小学校6年生女子)
幼いうちから人間力とマネーリテラシーを育む「CEO子ども起業家ベーシックコース」
ベーシックコース宿題発表例1(小学2年生男子)
学んだことを実践する機会もあります！','https://sys.ceokidsacademy.com/schoolopendetail/nagoya',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='nagoya');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='nagoya' and k.code in ('b','a','m','i','h','mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('hunibassasebohaiki',18,'ユニバス佐世保早岐校','九州・沖縄','長崎県','859-3214','長崎県佐世保市権常寺一丁目4-20-1-A','JR「早岐」駅から徒歩7分','080-2188-7147','平日 9:00-19:00（＊メール・SNS・フォームなどでのお問合せはこの限りではありません　＊レッスン中は電話に出れないことがありますのでご了承ください）','both','濵本 智博','https://goo.gl/maps/43pXBJgCr9XFUMTy9','https://ceokidsacademy.hunibas.com/',null,'2023年秋 長崎にCEOキッズアカデミーが初開校！子どもと大人のワクワクをソウゾウするスペースに。
ユニバス佐世保早岐校は地域、企業との交流を通じ子どもたちの「自分の人生を自由に生きる力」を育てます。
対面クラスの教室はJR早岐駅から徒歩7分で通学にも便利です。
オンラインクラス講師（日曜日）：小山雄一
オンラインクラス講師（土曜日）：塚本大樹
ママアカデミー講師：早形法吏子','https://sys.ceokidsacademy.com/schoolopendetail/hunibassasebohaiki',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='hunibassasebohaiki');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='hunibassasebohaiki' and k.code in ('a');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('akashiuozumi',19,'明石魚住教室','近畿','兵庫県','674-0074','兵庫県明石市魚住町清水137－2ハリマビル２０１','魚住駅より徒歩１５分','078-940-9810','公式LINEにて平日受付','both','森川 晴圭','https://maps.app.goo.gl/u6tGJybpVqo3SDYo8',null,'https://lin.ee/6Bb0hqo','【講師：壷井莉奈】
子ども達が社会で生きていくための力を身に付けられるようにお手伝いしたいです。
CEOキッズアカデミーオリジナルの起業教育プログラムで、親子のビジネスマインドを育成します。
好きなことを応援してもらえるのがクラウドファンディング。アドバンスコース受講中から挑戦が可能。','https://sys.ceokidsacademy.com/schoolopendetail/akashiuozumi',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='akashiuozumi');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='akashiuozumi' and k.code in ('b','a','m','i','h','mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('itsutsubashi',20,'五橋校','北海道・東北','宮城県','985-0823','宮城県仙台市青葉区五橋1-1-17  仙台ビルディング駅前館9階','◆電車をご利用の場合：仙台市地下鉄南北線「五橋駅」北2出口から徒歩約2分（約222m） / ◆バスをご利用の場合：最寄りのバス停「五橋一丁目」より徒歩約2分（約132m）です。 / ◆お車をご利用の場合：仙台駅から南西方向に約1km、車で約5分の距離です。','070-3187-7829','平日10時～18時（電話受付時間）、土日祝に頂いたお問合せには、翌営業日以降に折り返しご連絡いたします。','both','中村 仁','https://maps.app.goo.gl/ZCnemv1y5cDNVGNs5',null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
五橋校の教室では、経営者思考を身につけ、周りから愛され・応援される人材育成に力を注ぎます','https://sys.ceokidsacademy.com/schoolopendetail/itsutsubashi',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='itsutsubashi');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='itsutsubashi' and k.code in ('a');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('natori',21,'名取校','北海道・東北','宮城県','981-1231','宮城県名取市手倉田諏訪559-1','◆電車利用の場合： JR東北本線「名取駅」から徒歩約13分（約767m） / ◆バス利用の場合：名取市コミュニティバスを利用し、「大手町六丁目」または「大手町四丁目」バス停で下車、各バス停から徒歩約3分です。 / ◆車利用の場合：名取駅から県道273号線を南西方向に進み、約5分で到着します。','070-3187-7829','平日10時～18時（電話受付時間）、土日祝に頂いたお問合せには、翌営業日以降に折り返しご連絡いたします。','both','中村 仁','https://maps.app.goo.gl/RArzPpRDnuPsYku29',null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します','https://sys.ceokidsacademy.com/schoolopendetail/natori',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='natori');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='natori' and k.code in ('a');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('FLGAlondon',22,'FLGAロンドンオンライン教室','その他海外','海外',null,null,null,null,'土日祝に頂いたお問合せには、翌営業日以降に折り返しご連絡いたします。','online','中本 恭子',null,null,'https://www.facebook.com/share/17aJ34rwK5/','子ども達の発表の場としてCEOキッズビジネスコンテストを毎年開催！優勝者にはハワイ研修の副賞も。
日米での起業と5000万円投資した子育て経験を元に作られたママアカデミーは全てのママ必聴講座
マネーリテラシーを子ども時代から育むことで、お子さんの未来の選択肢を豊かにできます','https://sys.ceokidsacademy.com/schoolopendetail/FLGAlondon',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='FLGAlondon');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='FLGAlondon' and k.code in ('a','m','i','mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('sapporomaruyama',23,'札幌円山校','北海道・東北','北海道','064-0951','北海道札幌市中央区宮の森1条1丁目1-12','札幌円山校 / 札幌市地下鉄　東西線「西28丁目」駅より徒歩3-5分 / 駐車場2台（利用希望の方は事前にご予約ください）','08032948881','土日祝に頂いたお問い合わせは翌営業日にご返信致します。','both','村上 彩子','https://maps.app.goo.gl/MwCuecb7feNKAaXN7','https://forms.gle/aT9ZgTyjGpyYXe2P9',null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です','https://sys.ceokidsacademy.com/schoolopendetail/sapporomaruyama',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='sapporomaruyama');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='sapporomaruyama' and k.code in ('a','h','mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('takamatsuritsurin',24,'オンライン神戸北オリーブ教室','近畿','兵庫県',null,null,null,null,'日祝に頂いたお問い合わせメールは、翌営業日にご返信致します。','online','岸 身衣',null,null,'https://www.instagram.com/mie_kids_academy','CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
大人気！「子ども起業家ベーシックコース」は年長さん〜小３まで楽しく起業家マインドを伸ばせる講座です
CEOママアカデミーは、母親が経営者思考で子育てをしてこう！と皆で思考をアップデートしていく講座です','https://sys.ceokidsacademy.com/schoolopendetail/takamatsuritsurin',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='takamatsuritsurin');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='takamatsuritsurin' and k.code in ('b','a','h','mm');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('hopestokushimakokufu',25,'ホープス徳島国府校','四国','徳島県','779-3122','徳島県徳島市国府町府中308-1','国道192号線沿い、セブンイレブン徳島府中店前交差点の斜め向かい（国府中学校西側）。交差点角地にあり、駐車場有。/ JR徳島線府中駅から徒歩5分','080-6373-2351','平日9時～18時　/　時間外のお問い合わせは2日以内に折り返しご連絡いたします。','both','北谷 美穂','https://maps.app.goo.gl/YLAhyZh7XoyTS4Q9A',null,null,null,'https://sys.ceokidsacademy.com/schoolopendetail/hopestokushimakokufu',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='hopestokushimakokufu');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='hopestokushimakokufu' and k.code in ('a','m','i');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('nagoyakawana',26,'オンライン名古屋川名教室','中部','愛知県',null,null,null,'09060707988','9:00-18:00（教室受付時間）','online','近藤 賢一',null,null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です
2023年ビジネスコンテスト３位入賞！プレゼン力をつけさせるのは得意です。','https://sys.ceokidsacademy.com/schoolopendetail/nagoyakawana',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='nagoyakawana');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='nagoyakawana' and k.code in ('a','m','i','h','mm');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('overseas',27,'海外オンライン直営教室','その他海外','海外',null,null,null,'0466-96-0353','平日 9:00-17:00（電話受付時間） ※日本時間（＊メール・SNS・フォームなどでのお問合せはこの限りではありません）','online','CEOキッズアカデミー講師',null,null,'https://www.instagram.com/ceo_kids_academy/','CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
オンライン授業で世界中どこからでも受講可能！お子様の日本語レベルの維持にも効果的と好評です
アドバンスコース修了後は実際にクラウドファンディングに挑戦する生徒も！講師がサポートします
年1回キッズビジネスコンテストを開催！海外からも参加OK！優勝者にはハワイホームステイをプレゼント
CEOキッズアカデミーの新コース「CEOお金の基礎コース/子ども投資家コース」が2024年スタート！
CEOキッズアカデミー認定子ども起業インストラクター/全国で70教室以上が開校！','https://sys.ceokidsacademy.com/schoolopendetail/overseas',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='overseas');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='overseas' and k.code in ('b','a','ea','m','i','h','mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('suginami',28,'オンライン杉並教室','関東','東京都',null,null,null,null,'平日10:00-18:00（教室受付時間） 土・日・祝日に頂きましたお問合せのお返事は、業務開始以降、順次対応させていただきます。','online','山岸 由佳',null,'https://ceokids-suginami.hp.peraichi.com/',null,'総合型の入試方式へと変わり始めたこれからの時代にあった習い事です！
大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です
保護者向け無料説明会をオンラインで定期的に開催中です。新規開講のご要望も承っております。
ボーイスカウトで習得したロープ技術を使って出店した小学6年生のマリオリ社長。技術がビジネスに！
『美容師』を夢見て、1日限定でヘアアレンジショップを出店した高校1年生。夢実現イベントも開催！
自作ロボットとスマホを駆使したゲームを出店した中学1年生。夢を叶える為のスキルが学べます！','https://sys.ceokidsacademy.com/schoolopendetail/suginami',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='suginami');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='suginami' and k.code in ('a','m','i','h','mm');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('tokushimasakohitozai',29,'徳島佐古ひとざい教室','四国','徳島県','770-0026','徳島県徳島市佐古六番町11-8ヒトザイビル3階A','市バス佐古六番町バス停より徒歩3分','080-3924-3148','9時〜21時（電話受付時間）　すぐに出られない場合は折り返しお電話させていただきます。ご了承ください。','both','岡本昌幸','https://maps.app.goo.gl/mipkre5t2EDHMoJx7',null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、親子のビジネスマインドを育成します。
大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です。','https://sys.ceokidsacademy.com/schoolopendetail/tokushimasakohitozai',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='tokushimasakohitozai');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='tokushimasakohitozai' and k.code in ('a');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('smileedugifu',30,'オンラインスマイルエデュ校','中部','岐阜県',null,null,null,'090-9945-2424','日・祝日以外10：00～19：00（レッスン中及び休校日で対応できない場合、こちらから折り返しご連絡いたします。（タイミングによっては折り返しが翌営業日以降になることもございます。）','online','北川淳子',null,null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します。
大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です','https://sys.ceokidsacademy.com/schoolopendetail/smileedugifu',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='smileedugifu');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='smileedugifu' and k.code in ('a','mm');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('eduitsukaichi',31,'エデュパーク五日市校','中国','広島県','731-5125','広島県広島市佐伯区五日市駅前1-11-13','JR五日市駅徒歩2分','082-943-7149','火〜金13:00~20:00、土10:00~18:00','both','上田 克','https://maps.app.goo.gl/zbkNxeBXVx8sXeH5A',null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します','https://sys.ceokidsacademy.com/schoolopendetail/eduitsukaichi',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='eduitsukaichi');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='eduitsukaichi' and k.code in ('b','a','h');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('eduminamimachi',32,'エデュパーク皆実校','中国','広島県','734-0007','広島県広島市南区皆実町5－14－１','広島電鉄「皆実町6丁目」駅から徒歩2分','082-253-4639','火〜金13：00〜20：00／土・日10:00〜18：00（月曜日定休）','offline','上田 克','https://goo.gl/maps/qyfdXasS6bZws2uRA',null,null,'これからの時代を生きる子ども達に必要な、人生を生き抜く「7つの力」を身につけます
CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します','https://sys.ceokidsacademy.com/schoolopendetail/eduminamimachi',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='eduminamimachi');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='eduminamimachi' and k.code in ('b','a','h');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('soleil',33,'オンライン ソレイユ教室','関東','東京都',null,null,null,null,'お問合せフォームからご連絡ください。随時対応いたします。','online','松本耕太郎',null,'http://b-soleil.com/',null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、親子のビジネスマインドを育成します。','https://sys.ceokidsacademy.com/schoolopendetail/soleil',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='soleil');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='soleil' and k.code in ('m','i');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('tsujido',34,'辻堂教室','関東','神奈川県','251-0043','神奈川県藤沢市辻堂元町2-10-19','JR辻堂駅から徒歩15分／JR藤沢駅からバス７分、ソニー前バス停、湘南モールフィルより徒歩7分',null,'平日10:00～15:00／土日祝10:00～15:00','both','黒岩 奈々',null,null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
勉強の点数だけで満足？
稼ぎ方、いつ学ぶ？
こんな店舗ロゴなども簡単に作れるように！
広告や集客なども、楽しく学びます。','https://sys.ceokidsacademy.com/schoolopendetail/tsujido',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='tsujido');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='tsujido' and k.code in ('a','h','mm');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('rittotakano',35,'栗東高野 Kazunkey''s English House 教室','近畿','滋賀県','520-3045','滋賀県栗東市高野70','JR 手原駅から徒歩約25分',null,'日曜、祝日にいただきましたお問い合わせは翌営業日以降に折り返しご連絡いたします','both','山中和美','https://maps.app.goo.gl/LwCBrVx5eBRgNrJv8',null,'https://www.instagram.com/kazunkey','CEOキッズアカデミーオリジナルの起業教育プログラムで、親子のビジネスマインドを育成します。
大人気！「子ども起業家アドバンスコース」は小3〜大人まで楽しく起業家マインドを伸ばせる講座です。','https://sys.ceokidsacademy.com/schoolopendetail/rittotakano',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='rittotakano');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='rittotakano' and k.code in ('ea');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('hachinohekoda',36,'オンライン八戸小田教室','北海道・東北','青森県',null,null,null,null,'お問い合わせいただきましたら、折り返しご連絡いたします。','online','江渡 やよい',null,null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です','https://sys.ceokidsacademy.com/schoolopendetail/hachinohekoda',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='hachinohekoda');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='hachinohekoda' and k.code in ('a');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('zushi',37,'みらいくキッズ逗子校','関東','神奈川県','249-0006','神奈川県逗子市逗子2-1-13','横須賀線「逗子駅」下車徒歩5分','080-7588-3019','14:00-20:00（平日）','both','渡辺久登','https://goo.gl/maps/14Q9aRPtRw5VcKhh8',null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です','https://sys.ceokidsacademy.com/schoolopendetail/zushi',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='zushi');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='zushi' and k.code in ('a','h');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('hayama',38,'みらいくキッズ葉山校','関東','神奈川県','240-0111','神奈川県三浦郡葉山町一色1537','京急バス停「葉山大道」下車徒歩1分','070-5572-5530','14:00-20:00（平日）','both','渡辺久登','https://goo.gl/maps/maGdGJEKyXJ1SdDp7',null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です','https://sys.ceokidsacademy.com/schoolopendetail/hayama',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='hayama');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='hayama' and k.code in ('a','h');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('okayama',39,'オンライン岡山教室','中国','岡山県',null,null,null,null,'土日祝に頂いたお問い合わせは翌営業日にご返信します。','online','杉山 理恵',null,null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です','https://sys.ceokidsacademy.com/schoolopendetail/okayama',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='okayama');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='okayama' and k.code in ('a','h','mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('kumamoto',40,'オンライン熊本教室','九州・沖縄','熊本県',null,null,null,null,'土日祝に頂いたお問い合わせは翌営業日にご返信します。','online','青山 彰吾',null,null,null,'大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です','https://sys.ceokidsacademy.com/schoolopendetail/kumamoto',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='kumamoto');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='kumamoto' and k.code in ('a','h','mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('kawagoe',41,'川越教室','関東','埼玉県','350-1167','埼玉県川越市大袋新田572',null,null,'土日祝に頂いたお問い合わせは翌営業日にご返信します。','both','川田 小百合','https://goo.gl/maps/xyxB87dXBopWfnX19',null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です','https://sys.ceokidsacademy.com/schoolopendetail/kawagoe',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='kawagoe');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='kawagoe' and k.code in ('a','h','mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('hawaii',42,'オンラインハワイ教室','その他海外','海外',null,null,null,null,'土日祝に頂いたお問い合わせは翌営業日にご返信します。','online','藤田 広美',null,null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
大人気！「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です','https://sys.ceokidsacademy.com/schoolopendetail/hawaii',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='hawaii');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='hawaii' and k.code in ('a','m','i','h','mm','pp');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('osakaizumichuo',43,'オンライン大阪和泉中央教室','近畿','大阪府',null,null,null,null,'9:00-18:00（教室受付時間）※お問合せの返信は、受付時間外でも可能な場合は対応させて頂ます。','online','青木 貴美恵',null,null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる講座です','https://sys.ceokidsacademy.com/schoolopendetail/osakaizumichuo',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='osakaizumichuo');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='osakaizumichuo' and k.code in ('b','a','ea','m','i','h','mm');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('hiroshimaekimae',44,'エデュパーク広島駅前本校','中国','広島県','732-0821','広島県広島市南区大須賀町13-6 3F','JR広島駅から徒歩5分','082-568-1688','火〜金13:00~20:00、土日10:00~18:00','offline','亀島 由紀恵','https://maps.app.goo.gl/htRCGG2EjZM3f9Lc9',null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します','https://sys.ceokidsacademy.com/schoolopendetail/hiroshimaekimae',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='hiroshimaekimae');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='hiroshimaekimae' and k.code in ('b','a');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('fujisawa',45,'藤沢校','関東','神奈川県','251-0025','神奈川県藤沢市鵠沼石上１丁目７−８ ビッグライズビル ５F','JR「藤沢駅」徒歩5分 / 小田急線「藤沢駅」徒歩５分 / 江ノ島電鉄「藤沢駅」徒歩５分','070-3285-2323','平日10:00-18:00（電話受付時間）','both','小坂 香奈恵','https://goo.gl/maps/aZg6Sy1prPdfXoau9',null,null,'JR藤沢駅徒歩5分！アクセス良好で通学にも便利です。
幼いうちから起業家マインドを育み未来を生き抜くため必要な力を48のプログラムで学びます。','https://sys.ceokidsacademy.com/schoolopendetail/fujisawa',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='fujisawa');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='fujisawa' and k.code in ('b','a','h');
insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ('nagahama',46,'長浜校','近畿','滋賀県','526-0021','滋賀県長浜市八幡中山町477番地 風の街ビル','JR北陸線長浜駅徒歩30分 長浜警察署西','0749-63-7311','9:30-19:00（教室受付時間）','offline','中井 健太/ 澤 紗奈','https://goo.gl/maps/WMSD6JYq6NaHSomf9',null,null,'CEOキッズアカデミーオリジナルの起業教育プログラムで、子ども達のビジネスマインドを育成します
「子ども起業家アドバンスコース」は小3〜大学生まで楽しく起業家マインドを伸ばせる人気講座です','https://sys.ceokidsacademy.com/schoolopendetail/nagahama',true) on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;
delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug='nagahama');
insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug='nagahama' and k.code in ('a','h');
-- 公式の教室一覧に掲載がなくなった教室は非表示（削除はしません。本部の管理画面で再表示できます）
update public.classrooms set is_active=false where slug is not null and slug not in ('shimizuchotokura','utsunomiyaokamoto','tsukuba','senryaku','yokohamahigashi','ebisu','ginza','misatochuo','shizuokafujieda','ota','oumekawabe','rokko','yadoriba','nishioizumi','ioliteAro','syonan','nagoya','hunibassasebohaiki','akashiuozumi','itsutsubashi','natori','FLGAlondon','sapporomaruyama','takamatsuritsurin','hopestokushimakokufu','nagoyakawana','overseas','suginami','tokushimasakohitozai','smileedugifu','eduitsukaichi','eduminamimachi','soleil','tsujido','rittotakano','hachinohekoda','zushi','hayama','okayama','kumamoto','kawagoe','hawaii','osakaizumichuo','hiroshimaekimae','fujisawa','nagahama');

-- ===== Q&A回答集（公式サイト「よくあるご質問」より） =====
delete from public.faqs where source='official';
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','保護者のお悩み','反抗期で、将来したいことが何もないと言っています。そんな子でも学べますか？','反抗期は成長ホルモンによる本人にもコントロール不可能なイライラがもたらしていることがほとんどですが、現状に満足していない場合は、今までとまったく違う新しい世界や環境に飛び込む事で、そのことに対応することに時間とパワーを費やすことになるので、迷っている時間を回避してあげれるかもしれません。
CEOキッズアカデミーでは、学校とは異なる基準で学び、学力では図ることのない環境で、一人一人の意見を尊重し、同時に相手を尊重することを学んでいきます。とりあつかう事例も日本という狭い世界ではなく、世界の事例ですので、閉塞感を感じやすい反抗期のお子様ほど、今まで知らなかった世界を知る事で、本当にやりたい事が見つかるかもしれません。',1,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','保護者のお悩み','将来はユーチューバーになりたいというので、困っています。','いまやユーチューバーは子どもたちに人気の職業ですね。ご両親にはなじみがないうえに、危なっかしい職業にも見えますが、これからの時代は目まぐるしいスピードで新しい職業が生まれ、これまでにあった職業が廃れていく時代です。
CEOキッズビジネスプログラムでは、子どもたちにとっても興味のある、再生回数の少ないユーチューバーと再生回数の高い人気のユーチューバーとの違いなど、最先端のマーケティング手法とともに、どうやったらお金を稼げるユーチューバーになれるのか？について学べます。ご両親にとっても、現在のお仕事の参考にもなる最新の内容となっています。',2,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','保護者のお悩み','毎日だらだらしているのですが、どうすれば集中できるようになるのでしょうか','24時間という時間は、みな平等です。そして、お子様にとってのボスは両親でも、先生でもなく自分だけなのです。自分だけが、将来の自分につながっていけるのです。
現在の日本の学校では、先生の指示にないことをすると怒られたり、指示待ちのほうが子どもは楽だったりします。ですが、大人になると指示待ちの人間よりも、自分が一番ベストだと思う方法で最短で効果的に終了することが重要であり、評価されるようになります。
CEOキッズアカデミーでは、課題を通じて自分でやるべきことを時間管理することを学びます。また、時給の高い人と時給の低い人との差などの事例を通じて、なぜ時間管理ができる人間のほうが得なのか、わかりやすく学ぶことができるので、今の自分にとって必要なことが実感として見えてきます。',3,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','保護者のお悩み','学校の先生の話がつまらないというのですが、どうしたらよいのでしょうか','お子様がつまらないと思っていることを、一緒に深く掘り下げてみましょう。なぜ、どんな部分を自分はつまらないと思うのか？どうしたらおもしろくなるのか？その時、相手（先生）が変わることを期待するのではなく、自分の視点を変えてみることが重要です。
CEOキッズアカデミーでは、問題点をみつける→改善する→自分で解決するというステップを積み重ねて考えていきます。また、宿題を通じて親子で議論をする中で、ご両親は頭ごなしに否定するのではなく、お子様の気持ちや思考を理解して認めてあげることで、どのように相手に伝えれば正しく自分の思っていることが伝わるのか、相手を尊重した議論ができるようになります。',4,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','保護者のお悩み','うちの子は、勉強が苦手で困ってます。','決まりきった勉強が嫌いなだけかも？ 勉強に苦手意識があるお子様は、勉強以外での小さな成功体験を積み重ねることから始めてみましょう。まずは興味のあることだけをやらせてみてもいいかもしれません。
CEOキッズアカデミーの講座では、自分の身の回りの日常を、いつもとは違う視点で見ることから始めます。小さなステップを楽しく積み重ねていくので、自分にもできる！という体験から、ビジネスに興味を持つかもしれません。',5,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','カリキュラム','誰が開発したプログラムですか？','日米で活躍する起業家であるイゲット千恵子が日本の家庭の起業家マインドを底上げすることを目指し開発しました。',6,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','カリキュラム','修了生はどのような活躍をしていますか？','＊大好きな石のトランプを作り、ハワイで英語版の販売にも成功した生徒
＊ビーチクリーンとキッチンカーを掛け合わせたビジネスを始めた生徒
＊LINEスタンプをデザインして販売した生徒
＊グローバル思考になり、留学する決意をした生徒
＊デザイン力を生かして、イラストレーターとして受注に成功した生徒　など
それぞれの個性を生かして、自分の好きなことを形にし、目指す未来に向かって歩んでいます。',7,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','カリキュラム','親のほうが起業に興味がありますが、大人でも受講できますか？','子ども向けに作られているので、大人向けの起業講座の敷居が高いと感じられている方々にとってもお勧めできるプログラムです。＜子ども起業家アドバンスコース＞＜高校生&大学生のための起業講座＞のいずれも、大人向けクラスを開催できますので、ご希望の旨を事務局までご連絡ください。担当講師にお繋ぎいたします。',8,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','カリキュラム','勉強が嫌いなので、じっと聞いていられるか心配です。','正解のない問題に自分なりの答えを考え、みんなの前で発表していくなど、単なる座学ではありませんので、学校の勉強が苦手なお子さんも個性を発揮していただけるプログラムです。また、ビジネスを学び自分のやりたいことを見つけたら、それを実現するには勉強も必要なことがわかるので、勉強に力を入れ始めたお子さんも多くいます。今、勉強が嫌いでも、受講に問題ありませんのでどうぞご安心ください。',9,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','カリキュラム','社長になりたくない人にとっては、受ける必要がないプログラム内容ですか？','いいえ、CEOキッズアカデミーの教育プログラムは、個性を大切にやりたいことを形にできる力を育む内容です。これは誰しもが幸せに生きていくために必要な力であり、ビジネスマインドはどんな仕事に就いたとしても成功するためになくてはならないものです。また、正解のない問題について答えを考えていくことができる、全ての人に身につけて欲しい「生きる力」を伸ばしていくカリキュラムです。',10,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','カリキュラム','起業を学ぶというと難しそうですが、授業についていけますか？','小3〜対象の＜子ども起業家アドバンスコース＞では、ジューススタンドを題材に楽しくスローステップでビジネスマインドを育んでいきます。学校の勉強とは異なり、たくさんのケーススタディを元に、正解のない問題に自分なりの答えを探していきますので、正解不正解もありません。少しずつステップアップしていきながらビジネスというものに慣れ親しんでいき、最終的には自分のビジネスを考えられるように、経験豊富な講師がサポートしていきますのでご安心ください。',11,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','年齢','現在、小学2年生ですが、小3〜が対象の「子ども起業家アドバンスコース」から受講することはできますか？','まずは、年長〜小2を対象にした「子ども起業家ベーシックコース」を1年間で修了していただき、稼ぐ力の思考のベースを作っていただいたうえで、その後、小3〜「子ども起業家アドバンスコース」に進まれてはいかがでしょうか？無理にレベルをあげてレッスン内容が未消化になるよりも、最初はお子様の年齢に合わせたコースでの受講開始をお勧めしております。
ただし、掛け算割り算などを電卓を使って計算し理解することができる、自分の考えを発言する力がある、難しい言葉の説明を保護者がサポートできる、落ち着いた受講態度で受講できる、などの条件を満たし、さらに担当講師が認めた場合には、「子ども起業家アドバンスコース」から受講することもご相談可能です。（お約束はできかねます）',12,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','年齢','現在、大学生（または高校生）ですが、どのコースを選べばいいですか？','小3〜大学生までが対象の「子ども起業家アドバンスコース」で全48回（1回1時間）のレッスンでじっくりビジネスについて学ぶことができます。また、「高校生&大学生のための起業講座」は全5回（1回2時間）のレッスンで短期集中型でビジネスを生み出す力を養うこともできます。ご希望に合わせてお選びください。',13,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','年齢','現在、中学生（または小学3年生）ですが、どのコースを選べばいいですか？','小3〜大学生までが対象の「子ども起業家アドバンスコース」をお選びください。ジューススタンドを題材に楽しく学び進めながら、最終的には自分のビジネスを考えてまとめあげ、クラウドファンディングへの挑戦、そしてビジネスの実現を目指します。',14,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','年齢','現在、年長ですが、どのコースを選べばいいですか？','年長〜小2対象の「子ども起業家べーシックコース」をお選びください。「子ども起業家アドバンスコース」で自分のビジネスを考える前に、成功者に必要な「人間力」「ビジネスリテラシー」「マネーリテラシー」を伸ばせるベースとなる講座です。',15,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','年齢','小さいうちからビジネスを学ぶのは早くないですか？','小さいうちにビジネスマインドを身につけておくと、世の中の見え方が変わり、自分に必要なことがわかり勉強にも前向きに取り組めるようになります。また、大きくなればなるほど頭が固くなり、できない言い訳を考え始めるので、新しいことに抵抗なくチャレンジできる年齢から学び始めることをお勧めしております。',16,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','年齢','何歳から入会することができますか？','「子ども起業家ベーシックコース」は幼稚園年長から、「子ども起業家アドバンスコース」は小3からスタートできます。また、「STEAM講座」も幼稚園年長から受講が可能となっております。',17,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','月謝・受講料','お支払い方法を教えてください。','お支払い方法は教室によって異なりますので、各教室までお問い合わせください。',18,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','月謝・受講料','教材費は毎月必要ですか？','いいえ、教材費は次のコースの受講開始時に初回のみ必要となります。
＜子ども起業家ベーシックコース（日・英）＞＜子ども起業家アドバンスコース（日・英）＞＜高校生&大学生のための起業講座＞＜CEO子ども投資家コース＞',19,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','月謝・受講料','入会金や受講料はいくらですか？','受講料は教室によって異なります。詳しくは各教室にお問い合わせください。',20,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','説明会・体験レッスン','説明会はどのような方法で参加できますか？','＜オンライン教室の場合＞ZOOMライブ開催の説明会を開催しております。
＜対面教室の場合＞教室現地での対面説明会、ZOOMライブ開催の説明会のどちらも開催しております。',21,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','説明会・体験レッスン','説明会は子どもも一緒に参加できますか？','通常の説明会は、保護者様向けの内容となっております。お子様へは体験レッスンをお勧めしております。',22,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','説明会・体験レッスン','体験レッスンはどのような方法で参加できますか？','＜オンライン教室の場合＞ZOOMライブ開催の体験レッスンを開催しております。
＜対面教室の場合＞教室現地での体験レッスン、ZOOMライブ開催の体験レッスンのどちらも開催しております。',23,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','どの講座や教室が合っているのか分からず、迷ってしまいます。','ご安心ください！【無料の保護者様向けグループ説明会】で、お子さまにぴったりの講座や教室選びをサポートいたします。不安や疑問も、その場で直接ご相談いただけます。
お申込み：https://ceokidsacademy.com/parent-info-session/',24,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','親のサポートはどれくらい必要ですか？','オンライン授業の場合は、デバイスの立ち上げやZOOMの操作方法などのサポートをお願いいたします。また、毎回の宿題がありますので、お一人で取り組めない年齢のお子さんには、サポートをお願いいたします。',25,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','現在、中学生ですが、小学生と混ざってのクラスはレベルが合わないのでは？と心配です。','CEOキッズアカデミーでは、異年齢で学び合うことに価値をおいています。低年齢の受講生ほど、素直に自分のアイデアを発表できたり、夢に向かって何をしたらいいか？を恥ずかしがらずに話せる傾向があり、自分にブレーキをかけ始める中高生の受講生が逆に刺激を受けることが多いようです。また、高年齢の受講生が、自分より年齢が下の生徒をまとめる役割を自ら買って出て、リーダーシップを発揮することもあります。様々に影響を与え合うことで、お互いに素晴らしい部分を認め合う授業となりますのでご安心ください。',26,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','短期集中で学びたいのですが、最短でどれくらいの期間がかかりますか？','＜子ども起業家ベーシックコース＞月4回で1年で修了できます。
＜子ども起業家アドバンスコース（月謝制クラス）＞月4回で1年で修了できます。
＜子ども起業家アドバンスコース（集中受講クラス）＞初級相当の1〜16回の内容を8回（全8時間）にて修了できます。その後、月謝制クラスに編入し、続きを受講できます。
教室によっては、夏休みなどに集中開催してレッスンを前倒しで受講できるケースもありますので、まずはご相談ください。',27,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','オンライン教室と対面教室で、提供される授業は同じですか？','はい、同じコースであれば、オンライン教室でも対面教室でも同じ授業内容が提供されます。',28,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','最初は対面教室で、引っ越しのタイミングでオンライン授業に切り替えることはできますか？','可能です。受講先の教室かCEOキッズアカデミー事務局までご相談ください。受講中の教室で同じ進度のクラスがない場合は、他教室のクラスに編入することができます。',29,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','海外在住ですが、海外からオンライン受講することはできますか？','もちろん可能です。時差など考慮して頂きご都合のつく曜日時間帯でご受講ください。基本的には日本語で授業が進みますので、日本語レベルの維持にも効果的と好評です。また教室によっては英語での開催も可能な場合があります。事務局までご相談ください。',30,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','受講中の子供の様子が気になります。','オンライン教室の場合は、ZOOMへ保護者の方1名までお耳だけご参加いただくことが可能です。また、オンライン教室・対面教室問わず、講師から定期的にお子さんの状況について共有いたしますのでご安心ください。',31,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','内気で引っ込み思案のため、オンライン授業で顔を出すのを嫌がるかも知れません。どうすればいいですか？','授業の進行上、オンライン授業ではカメラは必ずオンにして頂くようお願いしています。お子さんに顔を映してもらえるまで、講師が丁寧にフォローいたします。顔出しを嫌がったお子さんでも、コミニュケーションをとっていると回を追うごとに平気になっていきますのでご安心ください。また、体験レッスンでお子さんと講師の相性を確認していただくこともできます。是非ご利用ください。',32,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','子どもが現在不登校なのですが、平日昼間に開催している講座はありますか？','平日昼間に開催している講座は不定期で募集しています。またご要望があればご希望の曜日時間で時間割を設けることも可能ですので、事務局までお問い合わせください。また、不登校の方でも平日夕方以降の開催枠にご参加されているかたも大変多いです。是非ご検討ください。',33,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','休んだ時の振替レッスンはありますか？','月謝制クラスにおいて、授業を欠席する場合は、事前に電話またはメールにて教室までご連絡ください。次回レッスンまでに振替が可能な授業がある場合は、月1回まで振替受講が可能です。もしくは、振替受講の代わりに録画受講が可能な場合がございます。なお、教室によって、授業振替制度を設けていない場合がございますので、ご注意ください。詳しくは、在籍する教室にお問い合わせください。
また、受講生の都合により欠席された場合には、月会費の返金はいたしかねますので、ご了承ください。
月謝制クラス以外の講座において、基本的には振替制度はございません。場合によって、録画受講が可能な場合がございますが、教室により異なります。事前に、電話またはメールにて受講先の教室にお問い合わせください。',34,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','保護者の付き添いは必要ですか？','「子ども起業家ベーシックコース」を対面教室で受講される場合、年長のお子さんについては保護者の方お一人付き添いをお願いする場合があります。教室の方針やお子さんの自立の状況にもよりますので、各教室にてご相談ください。
「子ども起業家ベーシックコース」「子ども起業家アドバンスコース」をオンラインで受講される場合、お子さんが自由に発言することを最も重視しておりますので、お子様が操作方法で困った時以外は、保護者の方と離れて別室で受講いただくことをお勧めしております。オンライン受講の場合、保護者の方は1名まで、お子様とは別デバイスから音声なし&お顔なしで、お耳だけの参加が可能です。
また、「子ども起業家アドバンスコース」の親子クラスの場合は、親子でのご参加が可能です。',35,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','受講する教室は自分で選ぶことができますか？','まずは、受講方法を　お近くの教室　もしくは　オンライン教室　のどちらかをお選びください。オンライン教室の場合は、複数の曜日時間でクラスがありますので、都合が合う教室をお選びください。',36,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','どんな先生が教えてくれますか？','子ども達の意見を拾い上げて、個性を伸ばしてあげたい！未来のために必要な力は点数じゃない、生きる力を伸ばしてあげたい！という熱い想いを抱いた講師陣がお待ちしております。子ども達のアイデアを否定せずに、良いところを伸ばすよう指導にあたっています。',37,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','月に何回受講する必要がありますか？','「子ども起業家ベーシックコース」「子ども起業家アドバンスコース」については、月2回/月4回など、教室によって開催クラスが異なります。ご都合の良い回数のクラスをお選びください。その他のコースについても募集中の教室によって様々です。定期的に集中受講クラスも開催されます。',38,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','受講方法','オンライン教室か対面教室、どちらを選べばいいか悩んでいます。','お近くに対面開催の教室があれば、ぜひ一度、説明会をご予約いただき教室へお越しください。教室の雰囲気や募集中のクラスの曜日時間が合えば、対面受講がおすすめです。お近くに対面開催の教室がなければ、オンライン教室をお選びいただくことになります。また、他の習い事などでお忙しい場合などは、通学の時間が不要なオンライン教室をお選びいただくと、自宅から受講いただくことができます。保護者の方の送迎が不要であることもオンライン教室のメリットです。',39,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','CEOキッズビジネスコンテスト','まだ小学生のため、キッズビジネスコンテストの応募は不利じゃないかと心配です。','過去の優勝者は小学生が多いのをご存知ですか？2022年の優勝者も小学5年生でした。年齢よりもアイデアと熱意、プレゼンテーションでの伝え方を審査員は見ています。お子さんの力を信じて応援してあげてください。',40,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','CEOキッズビジネスコンテスト','CEOキッズビジネスコンテストは何回までチャレンジできますか？','何度でもチャレンジすることができます（2022年現在）。失敗を恐れず、やり続けることがビジネスの基本です。ぜひ新しいビジネスプランを練って、毎年チャレンジしてみてください。
＊過去に優勝された方を除きます。',41,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','CEOキッズビジネスコンテスト','CEOキッズビジネスコンテストに応募するには条件がありますか？','ご応募いただけるのは以下の生徒です。
＜子ども起業家アドバンスコース＞48回まで修了された方（旧CEOキッズビジネスプログラム上級講座を修了された方を含みます）、＜高校生&大学生のための起業講座＞を修了された方',42,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','ママ・パパ向け講座','CEOパパアカデミーをパパに受講してもらいたいのですが、本人の参加意思が乏しいので今回は難しそうです。そのためママの私が参加しますが、それでも効果はありますか？','はい、効果があります。CEOパパアカデミーは、子育てにおける父親のポジションを理解するのに最適な講座です。
ママにとっても、それを理解しておくことで、お父さんがどう立ち回ると家庭がうまく回るのかを知っておくことは、夫婦で上手に子育てをしていくために必要なことです。学んだことを、パパに少しずつ伝えていってください。',43,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','ママ・パパ向け講座','CEOパパアカデミーに父親１人だけの参加です。移動中に参加することになりそうですが、セミナー中のカメラの顔出しは必要ですか？','ZOOMライブセミナーでは、基本的に講師以外はミュートにしていただき講座を進めます。そのため、講師は皆さんの表情だけが唯一感じ取れるリアクションであり、皆さんのご様子によって説明を増やしたりすることもございます。
質問を投げかけて手をあげていただいたりする場合もございますので、できる限りカメラはオンでご参加いただけますと幸いです。',44,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','ママ・パパ向け講座','「経営者思考」と聞くと難しそうで、受講してCEOママアカデミーの内容についていけるか自信がありません。','参加者の皆さんに楽しみながら理解してもらうための特別な「グループワーク」をご用意しています。
笑いの絶えない講座との感想が多く寄せられていますとおり、かた苦しいワークではありません。
CEOママアカデミー は全体を通して、座学ばかりではなく、講師と参加者の皆さんの双方向のコミュニケーションを大切に進めて参りますので、どうぞご安心ください。',45,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','ママ・パパ向け講座','CEOママアカデミー（またはパパアカデミー）が気になっているのですが、値段が高いので申込をためらっています。','これは、あなたの未来への投資額です。
安いか高いか、学んだことを生かせるかどうかを決めるのは未来のあなた自身です。
経営者思考の子育てを学んだことで、今後の家族運営と子育て、そしてあなたの仕事をバランスよくうまく回すことができれば、この受講料以上のメリットを手にすることができるはずです。
（パパアカデミーの場合）「パパの子育て方法」を学べる場というのは、数少ない貴重な機会です。富裕層の事例も知ることができるので、この受講料以上のメリットを手にすることができるはずです。',46,'本部（公式サイト）');
insert into public.faqs (source,category,question,answer,sort,author_name) values ('official','ママ・パパ向け講座','いま妊娠中ですが、子どもが生まれる前にCEOママアカデミー/CEOパパアカデミーを受講するのは早すぎますか？','いいえ、お母さん・お父さんになる前に知っておくのは最高の受講タイミングです。
子育てや家族との関係につまづいた時も、このCEOママアカデミー/CEOパパアカデミー で学んだ子育て思考があれば、早い段階で解決することができます。
昭和思考の子育てが時代遅れだということを知っておくだけでも、新米ママと新米パパの子育てを楽にします。',47,'本部（公式サイト）');

-- ===== 悩み別の集客ページ・ノウハウ（本部資料00〜09をもとに作成） =====
delete from public.articles where id='a0000000-0000-4000-8000-000000000101';
insert into public.articles (id,section,category,sort,title,summary,body) values ('a0000000-0000-4000-8000-000000000101','knowhow','クラウドファンディング',1,'開校資金・新コースの資金を集めたい（クラウドファンディング）','教室で使うなら「購入型」から。使うかの判断、金額・期間・リターンの設計、準備、募集期間、終了後の入金と履行まで。','## こんなときに
- 開校・教室改装の資金を集めながら、ファンも作りたい
- 新コース・教材を先行予約で売りたい、テストマーケティングしたい

## 1. 使うかどうかの判断
### 4つの種類
| 種類 | リターン | 備考 |
|---|---|---|
| 購入型 | 商品・サービス | 特定商取引法の対象 |
| 寄付型 | なし（お礼状など） | 社会貢献・災害支援 |
| 投資型 | 株式や配当 | 金融の規制が別にある |
| 融資型 | 借入金 | 利息つきで返済 |

教室で使うなら**購入型**から。購入型は寄付ではなく「商品やサービスを先に買ってもらう」仕組みで、集まったお金は売上として扱うのが一般的です。リターンを届ける責任が生じます。

| 向いている場面（例） | 向かない場面（例） |
|---|---|
| 新コース・教材の先行予約 | いつまでに資金が必要か決まっていない |
| 開校・改装の資金とファンづくり | リターンを用意できる見通しがない |
| 新商品のテストマーケティング | 応援してくれる人が周りにいない |

## 2. 設計：金額・期間・リターン・サイト
### 方式
| All or Nothing | All in |
|---|---|
| 目標金額に達した時だけ受け取れる | 未達でも集まった分を受け取れる |
| 未達なら全額返金・手数料もなし | 必ずリターンを届ける必要がある |
| 必要額が明確な計画向き | 少額でも実施できる計画向き |

### 目標金額は3つを足して決める
**実施費用**（計画に最低限必要な費用）＋**リターン費用**（制作・梱包・送料）＋**手数料**（サイトに払う手数料）

例：手取り100万円がほしい場合、手数料17%（税別）なら約121万円、税込18.7%なら約123万円が最低ライン（計算値）。

### 期間と価格
- 募集期間：CAMPFIREは1〜79日（All or Nothingは1〜59日）。30〜45日が多い
- リターンの最低価格：CAMPFIREは500円から。送料・消費税込みで設定
- 価格は原価・梱包・送料・手数料を含めて設計。早割・セット割で初動をつくる

### 主なサイト（目安・2025年5月時点）
| サイト | 手数料の目安 | 特徴 |
|---|---|---|
| CAMPFIRE | 17%（税別）掲載無料 | 国内最大級。1案件1担当者制 |
| Makuake | 20%前後（第三者記事） | 新商品向け。審査が厳しい |
| READYFOR | プラン別（13.2〜19.8%税込の例） | 社会貢献・地域系に強い |

**手数料や条件は変わるため、申込前に必ず各社の公式で確認してください。**

## 3. 準備：法務・ページ・リスト
### 公開前に確認する4つ
1. **特定商取引法の表記**：購入型は通信販売。表記方法はサイトの方式に従う
2. **景品表示法・薬機法**：誇大・虚偽の表現はNG
3. **肖像権・著作権**：生徒の写真や他人の素材は許諾を取る
4. **許認可・必要書類**：業種や商品で必要なものをサイトに確認

### プロジェクトページ
1. 最初に見える1枚で伝わるメイン画像
2. 誰のどんな課題を解決するか、分かりやすいタイトルと概要
3. 文章と画像のバランス。プロフィールも設定して信頼を作る
4. 第三者の応援メッセージを載せる

### 公開前に「第一波」をつくる
- CAMPFIREは申請時に審査担当へ申し出ると「まもなく公開」に無料掲載できる
- 保護者・LINE・Instagram・知人など、応援してくれる人のリストを作る
- 公開日から動けるよう、告知文と連絡先を準備する

### 申込から公開まで（CAMPFIREの場合）
相談・申込（掲載は無料）→ページ作成（数日〜1か月程度）→審査・公開（最短即日・営業日）→募集開始。リターンの手配は公開前に目途を立てます。

## 4. 募集期間中にやること
1. 初日に一気に告知（第一波のリストへ個別に連絡）
2. 活動報告をこまめに出す
3. 応援メッセージを集める
4. 終了前のラストスパートで、残り期間と目標をはっきり伝える

**表現の注意**：実績・効果は事実の範囲で。「必ず」「絶対」「地域No.1」は根拠がなければ使わない。誇大表現は景品表示法の問題になり、サイトの審査でも却下されます。

## 5. 終了後：入金・会計・履行
- 入金はCAMPFIREなら月末締め・翌月末払い（サイトで異なる）
- 購入型の資金は売上として扱い、リターンを提供したときに売上計上するのが一般的（前受金→売上）
- 手数料・広告費は費用。処理は税理士に確認する
- リターンは期日どおりに届ける。届けられない場合は返金が必要
- お礼と完了報告まで出すとファンになる。支援者を体験・入会・紹介につなぐ

## 道のりのカレンダー（目安）
| 時期 | やること |
|---|---|
| 公開の2〜3か月前 | 目的・金額・方式・サイトを決め、相談する |
| 公開の1か月前〜 | ページ作成・法務確認・第一波リスト・リターン手配 |
| 募集期間（30〜45日が多い） | 告知・活動報告・応援メッセージ |
| 終了月の翌月末ごろ | 入金（CAMPFIREの場合）。以後リターン履行・会計処理 |

出典：本部資料「08 クラウドファンディングの道のり」（元資料の出典：CAMPFIRE公式・CAMPFIREアカデミー、Makuakeヘルプ、マネーフォワード クラウド会計、税理士ドットコム、日本クラウドファンディング協会資料ほか）');
delete from public.articles where id='a0000000-0000-4000-8000-000000000102';
insert into public.articles (id,section,category,sort,title,summary,body) values ('a0000000-0000-4000-8000-000000000102','knowhow','法人設立',1,'教室を法人化したい（法人設立の流れと設立後の手続き）','株式会社と合同会社の違い、設立前に決める6つ、設立の手続きと費用、設立後の届出を期限順にまとめました。','個別の判断は司法書士・税理士・社労士に確認してください。

## 1. 全体像
### 株式会社と合同会社
| 項目 | 株式会社 | 合同会社 |
|---|---|---|
| 設立費用の目安 | 約20〜25万円 | 10万円前後 |
| 信用度 | 高い | 株式会社より低い |
| 定款認証 | 必要（公証役場） | 不要 |
| 決算公告 | 義務あり | 義務なし |
| 手続き期間の目安 | 約4週間〜 | 約3週間〜 |

### 会社法上の設立条件はゆるい
- 発起人は1名から（個人でも法人でもよい）
- 取締役は1名から（発起人がそのまま就任してもよい）
- 資本金は1円から（運転資金3〜6か月分が目安。少なすぎると与信で不利）

### 4つの山
**決める**（商号・住所・目的・資本金・役員）→**つくる**（定款作成・認証・資本金払込）→**登記**（法務局に申請。完了で法人成立）→**届出**（税務署・年金事務所・労基署など）。手続きの多くは設立日から「5日・10日・1か月・2か月・3か月」の期限つきです。

## 2. 設立前に決めること
| 決めること | ポイント |
|---|---|
| 商号 | 会社の正式名称。使える文字にルールあり |
| 本店所在地 | 登記する住所 |
| 事業目的 | 将来の事業も見据えて書く |
| 資本金 | 1円から可。運転資金で考える |
| 役員 | 取締役1名から。代表者を決める |
| 決算期 | 事業年度の終わりの月 |

**資本金で変わること**
- 初期費用＋3〜6か月の運転資金が目安
- 極端に少ないと融資・取引の審査で不利
- **1,000万円以上は消費税の新設法人**（1期目から課税）
- 許認可の業種は最低資本金が決まっている

**あわせて用意するもの**：実印（代表者印）、発起人・役員の印鑑証明書など（住所の表記を統一）、業種による許認可の確認。

## 3. 設立の手続きと費用（株式会社の5ステップ）
1. **定款を作る**：電子定款なら収入印紙4万円が不要
2. **公証役場で定款認証**：資本金100万円未満3万円／100〜300万円4万円／その他5万円
3. **資本金を払い込む**：発起人の口座へ入金し、通帳の写しを用意
4. **法務局へ登記申請**：登録免許税は資本金×0.7%（最低15万円）
5. **登記完了**：登記事項証明書・印鑑証明書を取得。**設立日は登記の日**

| 費用項目 | 株式会社 | 合同会社 |
|---|---|---|
| 定款認証手数料 | 3万〜5万円 | 不要 |
| 収入印紙（紙の定款） | 4万円（電子定款は不要） | 同左 |
| 登録免許税 | 最低15万円 | 最低6万円前後 |
| 最低の総額の目安 | 約21万円（印鑑代含む） | 10万円前後 |

軽減条件（1.5万円）は日本公証人連合会で確認してください。

**新制度**：2024年10月1日から、株式会社は設立の登記と同時に申し出ると、登記事項証明書の代表者の住所を市区町村までの表示にできます（法務省「代表取締役等住所非表示措置」）。

## 4. 設立後の届出（期限順）
| 期限 | 提出先 | 届出 |
|---|---|---|
| 5日以内 | 年金事務所 | 健康保険・厚生年金 新規適用届（事業主のみの法人も対象） |
| 10日以内 | 労働基準監督署 | 労働保険 保険関係成立届（従業員を雇うとき） |
| 10日以内 | ハローワーク | 雇用保険適用事業所設置届（従業員を雇うとき） |
| 1か月以内 | 税務署 | 給与支払事務所等の開設届出書 |
| 随時 | 税務署 | 源泉所得税の納期の特例の承認申請（給与の人数が10人未満） |
| 2か月以内 | 税務署 | 法人設立届出書（定款の写しなどを添付） |
| 2か月以内（目安） | 都道府県・市区町村 | 法人設立届出書（期限は条例による） |
| 3か月以内 | 税務署 | 青色申告の承認申請書（3か月後か最初の期末の、早い日の前日まで） |
| 最初の確定申告まで | 税務署 | 棚卸・減価償却の届出（出さない場合は法定の方法） |
| 最初の事業年度の終了日まで | 税務署 | インボイス登録申請（希望する場合） |
| 速やかに | 税務署 | 消費税の新設法人届（資本金1,000万円以上。設立届に記載すれば不要） |

**期限が休日のとき**：提出期限が土日祝日なら翌日が期限。ただしインボイス登録申請書の期限はこの扱いの対象外です。

### 消費税とインボイスの要点
- 設立1・2期は原則免税（新設法人に該当する場合などを除く）
- インボイスの登録を受けている間は課税事業者になり、免税ではいられない
- 2割特例は、法人は2026年9月30日を含む課税期間までで終了

## 5. 運営が始まってから
| 続く費用と義務 | 内容 |
|---|---|
| 法人住民税の均等割 | 標準税率で年7万円（資本金等1,000万円以下・従業者50人以下）。赤字でもかかる |
| 社会保険料 | 事業主1人の法人も加入。報酬を払う限り毎月 |
| 決算と申告 | 決算書と法人税の申告書を毎年作成 |

| 相談内容 | 専門家 |
|---|---|
| 設立登記・定款 | 司法書士 |
| 税務・決算・消費税・インボイス | 税理士 |
| 社会保険・労働保険・雇用 | 社会保険労務士 |

## チェックリスト
- [ ] 設立前：6つの基本事項・資本金・許認可の確認
- [ ] 設立直後〜10日：年金事務所・労基署・ハローワーク
- [ ] 1か月〜2か月：税務署・都道府県・市区町村
- [ ] 3か月・決算前：青色申告承認申請・インボイス・消費税の確認

出典：本部資料「09 法人設立の流れと設立後の手続き」（元資料の出典：国税庁、日本年金機構、法務省、マネーフォワード クラウド会社設立、freee、弥生ほか）');
delete from public.articles where id='a0000000-0000-4000-8000-000000000001';
insert into public.articles (id,section,category,sort,title,summary,body) values ('a0000000-0000-4000-8000-000000000001','marketing','悩みから探す',1,'何から手をつければいいか分からない','集客は「認知→回遊→追い教育→体験」の一本道。作る順番と、今日やる最初の3歩をまとめました。','## こんな状態ではありませんか
- チラシ、Instagram、HP…どれからやればいいか決められない
- いろいろ手を出したが、つながっておらず体験申込に結びつかない

## まず全体の地図を持つ
集客は次の4段階で進みます。最終ゴールは「入会」ではなく、**まず「体験の申込」**です。

| 段階 | やること |
|---|---|
| 1. 認知 | 教室を知ってもらう |
| 2. 回遊 | HP・SNS・LINEなど媒体どうしを行き来させる |
| 3. 追い教育 | LINE・メールの自動配信で信頼を育てる |
| 4. 体験の場へ | 体験会・説明会・相談会に来てもらう |

## 作る順番（遠回りしない順）
1. **準備**：AI・ナレッジ（教室の説明書）・各種アカウント
2. **LP**：体験申込ページ。すべての媒体の「行き先」になる
3. **LINE導線**：申込後の自動配信で離脱を防ぐ
4. **HP**：教室の顔と検索の入口
5. **Instagram**：保護者が最初に確かめる場所
6. **SNS広告**：お金で見込み客を連れてくる
7. **紹介**：生徒が生徒を呼ぶ仕組み
8. **入会・改善**：体験の締めと数字の見直し

発信と紹介は、LP・LINE・HPという土台ができてからにします。

## 今日やる最初の3歩
- [ ] **ナレッジを作る**：教室の説明書を3種類（代表・講師／教室の魅力／デザインのルール）→「[文章が書けない](/articles/a0000000-0000-4000-8000-000000000007)」「[作業が回らない](/articles/a0000000-0000-4000-8000-000000000008)」
- [ ] **LPを1枚作る**：16パートの順に →「[体験の申込が少ない](/articles/a0000000-0000-4000-8000-000000000002)」
- [ ] **導線をつなぐ**：完了ページ→LINE→自動配信

## 悩みから探す早見表
| こんな悩み | 読むページ |
|---|---|
| 体験の申込が少ない | [体験の申込が少ない](/articles/a0000000-0000-4000-8000-000000000002) |
| 近所で見つけてもらえない | [近所の人に見つけてもらえない](/articles/a0000000-0000-4000-8000-000000000003) |
| SNSで知ってもらいたい | [Instagramで知ってもらいたい](/articles/a0000000-0000-4000-8000-000000000004) |
| 広告の成果が0件 | [広告を出したのに成果が0件](/articles/a0000000-0000-4000-8000-000000000005) |
| お金をかけず増やしたい／紹介が出ない | [紹介が出ない](/articles/a0000000-0000-4000-8000-000000000006) |
| 文章が書けない | [文章・キャッチコピーが書けない](/articles/a0000000-0000-4000-8000-000000000007) |
| 作業が回らない | [作業が回らない](/articles/a0000000-0000-4000-8000-000000000008) |
| 体験に来ても入会しない | [体験から入会につながらない](/articles/a0000000-0000-4000-8000-000000000009) |
| 広告費をいくら使っていいか分からない | [数字の見方が分からない](/articles/a0000000-0000-4000-8000-000000000010) |

出典：本部資料「00 学習マップ」');
delete from public.articles where id='a0000000-0000-4000-8000-000000000002';
insert into public.articles (id,section,category,sort,title,summary,body) values ('a0000000-0000-4000-8000-000000000002','marketing','悩みから探す',2,'体験の申込が少ない','原因の多くは「申込の受け皿（LP）」と「申込後の連絡（LINE）」がないこと。LPの16パートと4段の導線で解決します。','## こんな状態ではありませんか
- SNSやチラシを見た人が、どこから申し込めばいいか分からない
- 申込は入るが、体験当日までに連絡が取れなくなる・来ない

## なぜ起きるのか
- すべての媒体の「行き先」になる**体験申込専用のページ（LP）**がない
- 申込のあとに**LINE・メールで関係を育てる仕組み**がなく、当日までに気持ちが冷める

## 解決の手順
### 1. 体験申込LPを作る（6工程）
1. **何のページか決める**：体験・セミナー・相談会・見学の申込に1つに絞る
2. **文章を作る**：ライティング用のAIで各パートの文章を作る
3. **参考デザインを集める**：良いと思ったサイトを見本にする
4. **見た目を作る**：AIでパートごとに画像を作り、上から順に貼る
5. **フォームを作る**：配信ツール上で申込フォームを作る（AIに操作を任せてもよい）
6. **最下部を整える**：特定商取引法の表記・プライバシーポリシーをHPに作りリンクする

### 2. LPは16パートを上から順に
| # | パート | 入れるもの |
|---|---|---|
| 1 | ファーストビュー | 呼びかけ・キャッチコピー・権威性。笑顔の生徒写真 |
| 2 | 期間限定キャンペーン | 特典と期限 |
| 3 | 申込の説明 | 体験の中身と安心メッセージ |
| 4 | 申込ボタン | 「無料体験＋相談に申し込む」など |
| 5 | こんなお悩みありませんか | 悩み→理想の順 |
| 6 | 解決事例（実績） | 学年・期間と、どう変わったか |
| 7 | 選ばれる理由 | 強みを複数。**LPで最も目立たせる** |
| 8 | 他社比較表 | 自教室と他2社。自教室を目立たせる |
| 9 | コース紹介 | 名前・概要・対象・内容。おすすめに印 |
| 10 | 代表挨拶 | 創業の物語・経歴。顔写真を冒頭に |
| 11 | 教室情報 | 住所・最寄駅・目印・駐輪場・設備 |
| 12 | 講師紹介 | 担当と一言メッセージ。顔写真を冒頭に |
| 13 | 体験の流れ | 予約→日程調整→体験＋相談。**所要時間を書く** |
| 14 | 生徒・保護者の声 | 見出し＋本文＋学年 |
| 15 | よくある質問 | 料金・振替・教材など |
| 16 | 追伸 | 代表からの最後のメッセージ |

### 3. デザインの4つのコツ
- 見本をたくさん集め、上のパートから順に作る
- **スマホを優先**。横幅は1400pxで統一（縦は自由・PNG）
- 目立たせるのは「トップ画像」と「選ばれる理由」
- ボタンも画像で作る（700×200px・角丸・背景透過）。押すとフォームへ

### 4. 画像生成AIへの頼み方（16パート共通）
1. **定義**：「あなたはプロLPデザイナーです。私は〇〇教室の経営者です」
2. **大依頼**：画像を上から貼るLPを作る。添付のナレッジを読み、1枚作る
3. **中依頼**：今回のパート名・入れる文言・入れない言葉
4. **小依頼**：色（メイン・サブ・強調）と人物写真。2枚目以降は先に作った画像を添付
5. **出力**：横幅1400px・PNG・スマホで読める文字と行間
6. 実在の生徒・講師は写真を添付して配置を指定。それ以外の画像はAIに生成させる

### 5. 申込後の「4段の導線」をつなぐ
| 段 | 役割 |
|---|---|
| 体験申込ページ | フォーム一体型。ボタンを押すと下のフォームへ |
| 申込完了ページ | LINE登録を必ず案内。スマホはボタン、PCはQR |
| LINEステップ配信 | 体験当日までの離脱を防ぎ、魅力を伝える |
| メールのステップ配信 | LINE登録をし忘れた人に、もう一度案内 |

- 登録直後〜申込までの教育配信は**5通**をAIに順番に作らせる
- AIに作業を頼むときは「自分は初心者」「作りたい導線（4段）」「現状（契約・連携・LINE・画像の状況）」の3点を伝える
- 広告を出す場合、計測タグは**LPと完了ページの2ページ**に貼る（→[広告を出したのに成果が0件](/articles/a0000000-0000-4000-8000-000000000005)）

## チェックリスト
- [ ] LPのゴールは1つ（体験申込）に絞れている
- [ ] 16パートがそろい、スマホで読める
- [ ] 「体験の流れ」に所要時間が書いてある
- [ ] 完了ページでLINE登録を案内している
- [ ] LINE未登録者にメールで再案内している

## 未確認の項目
LPとは／LPデザインのコツ（動画の内容）、AIとブラウザ連携の準備は動画のみで、資料には収録されていません。

出典：本部資料「03 LP・LINE」「01 集客の土台」');
delete from public.articles where id='a0000000-0000-4000-8000-000000000003';
insert into public.articles (id,section,category,sort,title,summary,body) values ('a0000000-0000-4000-8000-000000000003','marketing','悩みから探す',3,'近所の人に見つけてもらえない','「検索（HP・SEO）」「Googleマップ（MEO）」「チラシ・看板」の3つの入口を整えます。','## こんな状態ではありませんか
- 「地域名＋習い事」で検索しても自教室が出てこない
- Googleマップに載っていない、口コミがない
- 教室の前を通る人に、何の教室か伝わっていない

## 解決の手順
### 1. HPの器をつくる
1. 教室の魅力を整理する（LP用に作ったナレッジを、各ページ作成時にAIへ添付）
2. レンタルサーバーを契約（標準プランで十分）
3. ドメインを取得（教室のURLになる）
4. 作成ソフトを立ち上げ、市販のテーマ（テンプレート）を当てる
5. 取得したドメインで **info@〇〇** の教室用メールを作り、問い合わせ・配信の差出元にする（信頼感が上がる）

### 2. HPのページ構成
- **メニュー**：TOP・特徴・コース・講師・声・教室情報・ブログ・体験申込（申込は右端）
- **トップ**：トップ画像→特徴への入口→コース→講師→声→お知らせ・ブログ→申込ボタン
- **特徴ページ**：「選ばれる理由〇選」で8〜12個。1つを「タイトル・画像・説明文」で作り、通うと得られること（ベネフィット）を書く。例：自習室あり→いつでも集中できる
- **コースページ**：1コース1ページ。前半「対象→教科→成果→お悩み→教室で解決」、後半「声→実績→先生のメッセージ→動画→日程→申込」
- **講師・教室情報**：名前・経歴・温かいメッセージと笑顔の写真。住所・Googleマップ・内観・外観・駐輪場
- **生徒の声**：タイトル・写真・属性（イニシャル・学年など）・本文の4部構成。ターゲットに近い声を選ぶ
- **よくある質問**：聞かれてはいないが答えで魅力が伝わる質問を2〜3個入れる
- **体験申込**：体験は複数回OK（例：3回まで）。フォームは名前・メール・電話の3項目

### 3. 写真とトップ画像
- 撮るもの：生徒（真剣・笑顔・先生が隣で教える）、先生（授業中とプロフィール用）、教室の中と外（内観・掲示物・外観・駐輪場・入口）
- プロに30枚以上まとめて頼む。明るく仕上げ、**掲載許可を必ず取る**
- トップ画像はAIに「デザイン力の高いHPデザイナー」として作らせる。写真は加工しない・顔に文字をかぶせない。3案から選び、PC 1920×800px／スマホ 1080×1140px で書き出す

### 4. 検索対策の土台（管理画面で入力するだけ）
1. 各ページのタイトルを「**地域名＋悩み**」に（例：〇〇市のピアノ教室｜初心者・大人歓迎）
2. 信頼の証を載せる：代表の経歴と想い・資格・指導年数・声・実績の数字
3. 住所・電話・営業時間・料金・コース・アクセスを決まった場所に書く
4. AI検索向けの情報を自動で付ける無料の拡張機能を入れる（具体的な名前は資料で未確認）
5. よくある質問ページを作る（ナレッジをAIに読ませ「質問を10個作って」）
6. 表示を軽くする（重い写真を貼りすぎない）

### 5. Googleマップ対策（MEO）
- ビジネスプロフィールに外観・内観の写真を追加する
- 入力欄をすべて埋める。「説明」に特徴と検索されたい言葉を入れる
- コースを「商品」として登録する
- 口コミを集める：その場でお願い・知人にも依頼・投稿用QRを用意
- 口コミには返信する（下書きはAI、確認と投稿は人）

### 6. チラシ・看板で近所に知らせる
- **チラシ**：ゴールは体験申込。ターゲットを1つに絞り、A3両面カラー。中面は「悩み→未来→指導法→声→無料体験→申込方法」の6段階。申込方法はLINE・電話・メールの3つ
- **看板**：のぼり＝何の教室か／壁看板＝通うとどうなれるか／タペストリー＝特徴／A型看板＝チラシを置いて配布。この順で「のぼり→壁看板→タペストリー→A型→チラシ→体験申込」とつなぐ

## チェックリスト
- [ ] HPのタイトルに地域名が入っている
- [ ] 住所・電話・料金・アクセスが載っている
- [ ] Googleマップの入力欄がすべて埋まり、写真がある
- [ ] 口コミ投稿用のQRがある
- [ ] チラシのゴールが「体験申込」になっている

## 未確認の項目
AI時代のHP集客・キーワードの選び方・検索対策ブログ・ページ別の詳しい作り方は動画のみで未収録。MEOで営業時間をどう設定するかも資料では未確認です。

出典：本部資料「04 HP・検索」「06 チラシ・看板・紹介」');
delete from public.articles where id='a0000000-0000-4000-8000-000000000004';
insert into public.articles (id,section,category,sort,title,summary,body) values ('a0000000-0000-4000-8000-000000000004','marketing','悩みから探す',4,'Instagramで教室を知ってもらいたい','習い事選びは「検索＋Instagram」で確かめる時代。アカウントの土台、保存される投稿、リール、毎月の見直しまで。','## なぜ教室にInstagramか
- ママ友の口コミから、検索とSNSで確かめる時代になっている
- フォロワーが少なくても、良い投稿なら知らない人にも届く
- 成長の変化が写真・動画になり、地域名で戦える

## 表示のルール（2026年時点の仕様が前提）
- 「誰に見せたら喜ばれるか」をAIが判断している
- 重視されるのは、いいねより **シェア・保存・DM**
- フォロワー外に届く入口：リール（拡散力最大）・発見タブ・検索
- やってはいけない：他人の投稿の転載、ハッシュタグの付けすぎ

## 解決の手順
### 1. アカウントの土台（最初に一度だけ）
1. **アカウント名**：「地域名＋習い事名」で検索に出す
2. **プロフィール文**：誰のための何の教室か、通うとどうなるか（3秒で伝わる看板）
3. **リンクは1か所**：LP（体験予約）に絞る
4. **ハイライトを5つ以上**：「はじめての方へ」「体験・料金」など

### 2. 固定投稿3枚で体験への流れを作る
1. 体験獲得用の投稿3つを1つの流れとして設計する
2. 3枚分をつなげた横長画像（3240×1080px）をAIで作り、正方形3枚に分割
3. 投稿文は「お悩み→選ばれる理由→変化→特典→申込方法→当日の流れ」
4. 投稿後にピン留めする

### 3. 保存される投稿の作り方
- 1枚目でつかみ、中で価値を渡し、最後に行動を促す（複数枚が効果大）
- 投稿文は「共感→価値→行動」。お役立ち型が保存されやすい
- リールは**最初の2秒**で結論か驚きを出す
- ハッシュタグは5〜10個（大・中・地域＆ニッチを混ぜる）
- ストーリーズは素の日常を。DMはすぐ丁寧に返す（体験申込は軽い質問から始まる）

### 4. リール動画の作り方
1. デザインツールで新規作成（1080×1920px）。素材を置き長さを調整
2. キャッチコピーに背景・角丸、太い角ゴシック、「無料体験」バッジ
3. 動きと音を付けて書き出す
4. AI字幕つきの編集ツールで字幕を自動作成し、無音を詰める。効果音は小さめに

### 5. 毎月の見直し
- 月1回インサイト（投稿の成績表）を見て、保存が多い型を増やす
- AIを「24時間働く文章スタッフ」に：投稿文・ハッシュタグ・台本・DM返信の下書き
- まずは「投稿文をAIに作らせる」1つだけ始める

## チェックリスト
- [ ] アカウント名に地域名が入っている
- [ ] プロフィールのリンクがLPになっている
- [ ] ハイライトが5つ以上ある
- [ ] 固定投稿3枚がピン留めされている
- [ ] 月1回インサイトを見ている

## 未確認の項目
リールと行動喚起の作り方・日々の運用は動画のみで未収録です。操作画面は変わるため、最新の公式ヘルプで確認してください。

出典：本部資料「05 Instagram・SNS広告」');
delete from public.articles where id='a0000000-0000-4000-8000-000000000005';
insert into public.articles (id,section,category,sort,title,summary,body) values ('a0000000-0000-4000-8000-000000000005','marketing','悩みから探す',5,'広告を出したのに成果が0件','成果0件のほとんどは「完了ページへの計測タグの貼り忘れ」。広告の3階建てと計測の仕組み、出稿と改善の手順です。','## まず疑うこと
**成果0件のほとんどは、完了ページへの計測タグ（ピクセル）の貼り忘れ**です。広告が悪いと決めつける前に、タグを確認してください。

## 広告の全体像
| 階 | 名前 | 決めること |
|---|---|---|
| 1階 | キャンペーン | 目的 |
| 2階 | 広告セット | 誰に・いくらで・どこで |
| 3階 | 広告 | 画像・文章・リンク先 |

計測の登場人物は3つ：**ビジネスアカウント＝本部**（ユーザー追加などの設定）、**広告アカウント＝お財布**（ページをつなぐ）、**計測タグ＝サイトに置く監視カメラ**。

## 解決の手順
### 1. 始める前に用意する3つ
- 個人Facebookアカウント（広告の入口）
- LPと完了ページのURL（リンク先と成果の目印）
- 支払い用クレジットカード

### 2. アカウントの土台
1. Facebookページ（教室の看板）を作る
2. ビジネスアカウントを作り、ユーザーを追加
3. 広告アカウントを作り、ページをつなぐ
4. ドメイン認証・支払い設定（動画中心の内容）

### 3. 計測タグを正しく貼る
1. タグ（ピクセル）を発行し、設置コードを受け取る
2. ページのheadに貼る：**LPに1回、完了ページに1回**。同じページに2回貼らない
3. 成果のルールを作る：完了ページのURLに届いたら成果1件
4. 動作確認は「管理画面のテスト機能」と「拡張機能」の二重チェック

### 4. 3階建てで出稿する
1. **キャンペーン**：目的は「売上（販売）」。日付と目的の名前を付ける
2. **広告セット**：成果地点＝完了ルール（最重要）。予算は1日1,000〜2,000円から
3. **配信先**：地域は商圏（例：半径5km）。年齢・性別は保護者層
4. **広告**：ページ名義・画像・本文・リンク先（タグ設置済みのLP）・ボタン

### 5. 公開前の最終確認4点
- [ ] 目的が「売上」になっている
- [ ] 成果に完了ルールが入っている
- [ ] 地域が商圏になっている
- [ ] リンク先がタグ設置済みのLPになっている

### 6. 出稿後の見方と改善
- 管理画面に「成果件数」の列を追加して見る
- **最初の約1週間は触らない**（学習期間）
- 広告は最低3種類を同時に出す（予算があれば5・7・10種類）
- 成果が落ちた広告は**削除せず停止**して入れ替える。2か月以上空けて再開も有効
- 審査で却下されやすい表現：「必ず成績が上がる」「絶対」「地域No.1」は根拠がなければ使わない

## 未確認の項目
広告の画像・動画の作成と追加の手順は動画のみで未収録です。管理画面は頻繁に変わるため、都度公式ヘルプで確認してください。

出典：本部資料「05 Instagram・SNS広告」');
delete from public.articles where id='a0000000-0000-4000-8000-000000000006';
insert into public.articles (id,section,category,sort,title,summary,body) values ('a0000000-0000-4000-8000-000000000006','marketing','悩みから探す',6,'紹介が出ない・お金をかけずに生徒を増やしたい','紹介は集客コストがほぼ0円で辞めにくい経路。紹介が出ない5つの落とし穴と、お願いの型・特典・記録の作り方。','## 紹介生徒は「信頼を前借りした」生徒
- 友達がいて期待値が正しいので**辞めにくい**
- 集客コストは**ほぼ0円**
- 入会率は広告経由の2〜3倍が目安（元資料の一般的な傾向で、本部の自社データではありません）

## 紹介が出ない5つの落とし穴（自教室を点検）
- [ ] 満足していても**言う機会がない**（紹介の場面を作っていない）
- [ ] 紹介の**やり方が分からない**（何と言うか、何を送るか）
- [ ] 特典が**片道だけ**（紹介した側だけ）
- [ ] 気持ちが高まる時を**逃している**（発表会後・お礼を言われた時・進級・合格時）
- [ ] 先生自身が**遠慮している**

## 解決の手順
### 1. 紹介が生まれる土台
- 「満足」ではなく「感動」を目指す
- 話したくなるネタを仕込む（例：成長の前後を動画・写真で渡す）
- 「紹介大歓迎」を掲示やお便りで常に見せる

### 2. お願いの型
1. **感謝・承認から入る**：まず感謝を伝える
2. **理由を添えてお願いする**：なぜ紹介してほしいかを伝える
- やってはいけない：紙を一斉配布するだけ、何度も催促する

### 3. 制度を設計する
- **特典は双方向**：紹介した人・された人の両方に。現金より体験価値
- **キャンペーン**：兄弟・友達ペア入会は2〜3月が最強。イベント招待型も
- **案内文の雛形**：お便り・LINE一斉配信・メールの3形を用意
- **記録**：申込時に「どなたの紹介か」を必須にし、シート1枚で管理

### 4. AIで自動化する
- 道具は3つ：AI（文章）・配信ツール・LINE
- まず1つ：「**入会30日後に紹介案内を自動配信**」
- 入会1〜2か月が紹介の黄金期

## 紹介だけに頼らない
紹介だけでは新しい生徒が入らずいずれ枯れ、量も自分で調整できません。紹介×他媒体の「オールレンジ集客」にしましょう。お金をかけない入口としては、検索・Googleマップ対策も有効です（→[近所の人に見つけてもらえない](/articles/a0000000-0000-4000-8000-000000000003)）。

## 未確認の項目
お願いの型の3ステップ目は資料で未確認です。

出典：本部資料「06 チラシ・看板・紹介」「00 学習マップ」');
delete from public.articles where id='a0000000-0000-4000-8000-000000000007';
insert into public.articles (id,section,category,sort,title,summary,body) values ('a0000000-0000-4000-8000-000000000007','marketing','悩みから探す',7,'文章・キャッチコピーが書けない','11のキャッチコピーの型、6群21の心理技法、AIへの頼み方（役割→要望→出力形式）で、ゼロから悩まず書けるようにします。','## こんな状態ではありませんか
- LP・チラシ・SNSの見出しが思いつかない
- 書いても「どこにでもある文章」になる

## 解決の手順
### 1. キャッチコピー11の型
| 型 | 使い方 | 主な使い場所 |
|---|---|---|
| ベネフィット直撃型 | 通った先の結果を言い切る | LP最上部・チラシ主見出し |
| 不安・お悩み共感型 | 悩みを言葉にして心を開く | LP冒頭・SNS1行目 |
| ターゲット限定型 | 年齢・地域・状況で絞る | 広告見出し・LP冒頭 |
| 数字・実績型 | 曖昧な言葉を数字に | HP実績欄・LPの証拠 |
| 限定・緊急・希少型 | 「今だけ」「あと〇名」 | 申込ボタン周辺 |
| 体験・無料オファー型 | 入口のハードルを下げる | 体験予約ボタン |
| ビフォーアフター型 | 今と未来の落差を描く | 生徒の声・SNS |
| 強み・差別化型 | 「他と何が違う」に一言で | 選ばれる理由 |
| 親の感情・未来型 | 親の愛情と期待に訴える | LPの締め・面談 |
| 疑問・問いかけ型 | 問いで当事者にする | SNS1行目・広告 |
| 安心・保証型 | 「失敗したら」の不安を消す | フォーム前・FAQ |

**組み合わせのコツ**
- 単発でなく「流れ」で組む（LP1枚・チラシ表面・SNS投稿で3点セット）
- 子ども目線のセリフと、自教室の固有名詞を入れる
- 否定→肯定の対比で印象を強める
- 「No.1」「最高」は根拠つきで。「絶対」「必ず成績が上がる」は使わない

### 2. 集客心理学（6群21技法）
| 群 | 技法 |
|---|---|
| 信頼と権威 | 権威性・社会的証明・行列効果・第三者話法 |
| 不安と痛みに寄り添う | 痛みの言語化・敵の明確化・ラベリング |
| 「欲しい」を生む | ベネフィットの未来見せ・ストーリーテリング・一貫性の原理 |
| 背中を押す決断 | 損失回避・希少性・緊急性・松竹梅 |
| 記憶と関係を育てる | 接触回数を増やす・返報性・ピークエンド・不協和の解消 |
| 言葉と見せ方 | フレーミング・アンカリング・文脈効果 |

**使う前の約束**：事実を、最も魅力的に伝える。「あと3名」と書くなら本当に残り3名のときだけ。信頼を失うと広告も紹介も効かなくなります。

### 3. AIに書かせる
- 指示は3つの順で：**役割設定**（あなたは〇〇の専門家です）→**要望**（大・中・小の順に具体的に）→**出力形式**（表・箇条書き・文字数など）
- 一発で完璧を狙わず、会話で直して育てる
- 教室のナレッジ（説明書）を添付すれば、毎回ゼロから説明しなくてよい
- 良い例を見せて「こんなふうに」と頼む（お手本提示）

### 4. 出す前の確認
- [ ] AIが書いた文は、出す前に必ず自分で読む
- [ ] HP・LP・チラシを声に出して読み、誤字に印をつける
- [ ] 問い合わせの返信文の冷たい言い回しを直す
- [ ] 数字・実績・法律は自分で事実確認する

出典：本部資料「01 集客の土台」「02 AI活用」');
delete from public.articles where id='a0000000-0000-4000-8000-000000000008';
insert into public.articles (id,section,category,sort,title,summary,body) values ('a0000000-0000-4000-8000-000000000008','marketing','悩みから探す',8,'作業が回らない・時間が足りない','AIに教室の情報を渡して頼む仕組みを作り、「AI部下」を1人ずつ増やします。外注を考えるタイミングも整理しました。','## 考え方
集客作業の大半は「AIに教室の情報を渡して頼む」だけで進みます。チャットのAIは「出前」、AIエージェントは「住み込みの料理人」のようなもの。まずは調べもの・資料作りから任せるのが最短です。

## 解決の手順
### 1. 準備（手順0）
- [ ] 主力のAIを1つ決め、教室専用の「プロジェクト（作業部屋）」を作る。最初は無料プランでOK
- [ ] ナレッジを3種類作る：**パーソナル**（代表・講師の経歴・想い）／**スクール**（教室の魅力・情報）／**デザイン**（色味・雰囲気のルール）
- [ ] 教室・生徒・講師の写真をそろえる
- [ ] 配信ツール・LINE・サーバー・ドメイン・Facebook・カードを用意する

### 2. 安全に使う4つの約束
1. **個人情報を入れない**（生徒・保護者の情報はAIに渡さない）
2. **著作権に気をつける**（他人の文章や画像をそのまま使わない）
3. **ファクトチェック**（数字・実績・法律は自分で確認。AIは「もっともらしいウソ」をつくことがある）
4. **最終判断は人間**（公開は人が行う）

### 3. 最初の3歩
1. 一人目のAI部下を動かす：まず「Instagram投稿文を作るAI」
2. うまくいった指示をマニュアル1枚にして保存する（スキル化）
3. 慣れたら専門分野ごとにもう一人増やす

### 4. AI部下の7つの設計図
| 役割 | 仕事 |
|---|---|
| SNS投稿の量産係 | 週1回「今週7本」と指示して予約投稿 |
| 検索対策ブログの書き手 | 保護者の悩みを20個出し、選んで記事化 |
| マップ口コミ返信係 | 下書きを作り、人が確認して投稿 |
| LINE教育配信の作家 | 登録直後〜申込までの5通を順に作成 |
| 競合・地域リサーチ秘書 | 近隣教室5つの料金・強み・弱みを表に |
| 体験会・説明会の資料係 | チラシ文面と当日の説明トークを作成 |
| 集客チームの司令塔 | 専門AIを3〜4人作った後に設置 |

精度が落ちたら会話を分け、新しいチャットで仕切り直します。声で指示する（音声入力）と入力の時間も減らせます。

### 5. 外注を検討するタイミング
| 分野 | いつ検討するか |
|---|---|
| 月謝の決済 | 生徒が増え、請求業務が大変になったとき |
| 検索連動型広告の運用代行 | SNS広告を自分で回し、予算が増えたとき |
| SNS運用代行 | 広告予算に余裕があり、投稿の質を上げたいとき |
| 商標登録 | ノウハウを守りたい・多店舗展開を考えるとき |

外注先は本部で決めて追記します。

## 未確認の項目
複数AIの使い分け・ナレッジの管理更新・画像生成の実践は動画のみで未収録です。

出典：本部資料「02 AI活用」「07 入会・改善・自動化」');
delete from public.articles where id='a0000000-0000-4000-8000-000000000009';
insert into public.articles (id,section,category,sort,title,summary,body) values ('a0000000-0000-4000-8000-000000000009','marketing','悩みから探す',9,'体験に来ても入会につながらない','体験の前に決めてもらい、体験は「確かめる場」に。当日の構成と締め方、媒体ごとの数字の見方です。','## 考え方
- **体験の前に決めてもらう**：LP・LINEで信頼を育て、体験は「確かめる場」にする
- 体験も手を抜かない。最後の印象が全体の印象を決める（ピークエンド）

## 解決の手順
### 1. 体験当日の構成
1. 無料体験（約60分）＋相談（約30分）
2. お子さんの今の状態を見て、最適なプランを提案する
3. **しつこい勧誘はしない**と最初に明言する
4. LPの「体験の流れ」に所要時間を書いておく

### 2. 体験前の不安を消しておく
- 体験は複数回OKにする（例：3回まで）
- 体験当日の流れを一歩丁寧に書き、笑顔の写真で安心感を出す
- フォーム前・FAQに「安心・保証型」の言葉を置く
- 申込後〜当日までLINEで魅力を伝え、離脱を防ぐ（→[体験の申込が少ない](/articles/a0000000-0000-4000-8000-000000000002)）

### 3. 数字で見直す
| 媒体 | 見る数字 |
|---|---|
| Instagram | 月1回、投稿の成績表（インサイト） |
| SNS広告 | 管理画面の成果件数 |
| 紹介 | 紹介者の記録（紹介シート） |

## 未確認の項目
体験会の流れづくり、試運用のチェックと強化の詳細は動画のみで未収録です。

出典：本部資料「07 入会・改善・自動化」「01 集客の土台」「04 HP・検索」');
delete from public.articles where id='a0000000-0000-4000-8000-000000000010';
insert into public.articles (id,section,category,sort,title,summary,body) values ('a0000000-0000-4000-8000-000000000010','marketing','悩みから探す',10,'数字の見方・広告費をいくらまで使えるか分からない','CVR・CPA・LTVなど集客の共通言語と、利益を4つの投資に回す考え方。','## 成果をはかる4つの数字
| 言葉 | 意味 | 例 |
|---|---|---|
| CVR（申込率） | 見た人のうち申し込んだ割合 | 100人中5人なら5% |
| 反響率 | 配った数に対する反応の割合 | チラシ1,000枚で3件なら0.3% |
| CPA | 生徒1人を集める費用 | 3万円で3人入会なら1万円 |
| LTV | 1人が辞めるまでに払う総額 | 月1万円×3年＝36万円 |

## いくらまで使えるか
集客にかけていい費用の上限は、**LTVとCPAを並べて**考えます。例：LTVが36万円で、CPAが1万円なら、広告で1人集めても十分に見合います。まず自教室のLTVを計算しましょう。

## 覚えておきたい言葉
| 言葉 | 意味 |
|---|---|
| 見込み客 | まだ生徒ではないが、将来なりそうな人 |
| ターゲット・ペルソナ | 「誰でも歓迎」は誰にも刺さらない。一人の人物まで具体化 |
| 導線 | 知ってから申し込むまでの通り道 |
| ファネル | 段階ごとに人数が減る様子。減る所を見つけて直す |
| LP | 申込専用の縦長ページ。ゴールは1つ |
| ファーストビュー | 開いて最初に見える画面。1〜2秒で読むか決まる |
| CTA | 次の行動を促すボタンや一言 |
| オプトイン | お客様が自分からLINEやメールに登録すること |
| リスト | 連絡が取れる見込み客の名簿 |
| ステップ配信 | 1日目・3日目・7日目…と自動で配信し関係を育てる |
| ブランディング | ロゴ・色・写真・言葉をそろえ「ちゃんとしてそう」を作る |
| USP | その教室にしかない選ばれる理由 |

## 利益を4つの投資に回す
| 投資 | 中身 |
|---|---|
| 集客投資 | 広告費、媒体の改善 |
| 生徒投資 | イベント・お祭り、教材、設備 |
| 展開投資（お金） | 貯金の投資、補助金・助成金、融資 |
| 展開投資（体制） | マニュアル化、FC・ライセンス化、人材強化、外注化 |

配分や順番は講義で口頭のみの説明で、資料では未確認です。

出典：本部資料「01 集客の土台」「07 入会・改善・自動化」');
delete from public.articles where id='a0000000-0000-4000-8000-000000000011';
insert into public.articles (id,section,category,sort,title,summary,body) values ('a0000000-0000-4000-8000-000000000011','marketing','悩みから探す',11,'「ちゃんとしてそう」に見えない（ブランドと心構え）','ブランドは「良さそう」の合計。細部で決まる集客の7つの原則と、今週やる4つの点検です。','## ブランドは「良さそう」の合計
- **見た目が大事**：保護者にどう映るかを考え抜く
- **細部に宿る**：「これで良いか」と問い、小さなミスも見逃さない
- **センスは日常で**：デザインや見せ方にアンテナを張る

## 集客の原則
1. **細かいところで決まる**：文章・写真・問い合わせへの返事
2. **「良さそう」を突き詰める**：見た目の統一と、信頼の積み重ね
3. **体験の前に決めてもらう**：体験は「確かめる場」。体験も手を抜かない
4. **AIを上手に頼る**：相談相手にする。何度でも聞く
5. **品質の最後は人が守る**：言葉の温度感。生徒・保護者への対応は人が行う
6. **自分で動ける力をつける**：経営者の目線を持ち、学び続ける
7. **迷う前に、まず動く**（タイトルのみ確認できた項目）

## 今週やること
- [ ] HP・LP・チラシを声に出して読み、誤字に印をつける →直す箇所の一覧ができている
- [ ] 問い合わせの返信文の冷たい言い回しを直す →返信のひな形が1本ある
- [ ] AIが書いた文は、出す前に必ず自分で読む →確認せず出した文が0本
- [ ] HP・LP・チラシ・SNSの色・写真・言葉を見比べる →ずれている所が分かる

出典：本部資料「01 集客の土台」');
