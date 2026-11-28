"""scripts/data の内容から supabase/seed_v2.sql を作る（python3 scripts/gen_seed_v2.py）"""
import json, re, pathlib
R = pathlib.Path(__file__).resolve().parent
q = lambda s: "null" if s is None or s == "" else "'" + str(s).replace("'", "''") + "'"
out = ["-- v2 データ（2026-11-28 取得：sys.ceokidsacademy.com/schoolopenlist・各教室ページ、ceokidsacademy.com/course/・/qanda/、本部資料00〜09）", "-- migration_v2.sql の後に実行してください。何度実行しても同じ結果になります。", ""]

# ---- コース（公式コース一覧の12コース＋学校向け） ----
COURSES = [
 ("b","CEO子ども起業家ベーシックコース","CEO子ども起業家ベーシックコース","年長〜","人間力と、マネー＆ビジネスリテラシーを暮らしの中で身につける","https://ceokidsacademy.com/ceo_kids_basic/","https://ceokidsacademy.com/wp-content/uploads/2023/02/TOP%E3%82%B3%E3%83%BC%E3%82%B9%E4%B8%80%E8%A6%A7_%E3%83%99%E3%83%BC%E3%82%B7%E3%83%83%E3%82%AF%E7%94%BB%E5%83%8F24124050_m-1.jpg"),
 ("a","CEO子ども起業家アドバンスコース","CEO子ども起業家アドバンスコース","小学校3年生〜","ビジネス思考の基礎と、夢を実現するための力を身につける","https://ceokidsacademy.com/ceo_kids_advance/","https://ceokidsacademy.com/wp-content/uploads/2023/01/advance-sm.jpeg"),
 ("m","CEOお金の基礎コース","CEOお金の基礎コース","小学校3年生〜","お金を持ったら身につけておきたい、お金を味方にする基礎を学ぶ","https://ceokidsacademy.com/money/","https://ceokidsacademy.com/wp-content/themes/ceokidsacademy/img/money_thumb.jpg"),
 ("i","CEO子ども投資家コース","CEO子ども投資家コース","小学校3年生〜","大人になっても役立つ投資家思考を育み、自立した人生を送れる力を身につける","https://ceokidsacademy.com/investment/","https://ceokidsacademy.com/wp-content/themes/ceokidsacademy/img/investment_thumb.png"),
 ("eb","英語ベーシック","CEO子ども起業家ベーシックコース 英語プログラム","年長〜","人間力とマネー＆ビジネスリテラシーを\"英語\"で学び、暮らしの中で身につける","https://ceokidsacademy.com/basic_english/","https://ceokidsacademy.com/wp-content/uploads/2025/05/basic_eng-e1747971654267.png"),
 ("ea","英語アドバンス","CEO子ども起業家アドバンスコース 英語プログラム","小学校3年生〜","ビジネス思考の基礎と、夢を実現するための力を\"英語\"で身につける","https://ceokidsacademy.com/advance_english/","https://ceokidsacademy.com/wp-content/themes/ceokidsacademy/img/ad_eng_thumb.png"),
 ("cs","受験対策 学生起業コース","受験対策 学生起業コース","中学生・高校生","国内外の名門校に合格した起業家育成プログラム。１年間で学生起業が基礎から学べます。","https://ceokidsacademy.com/comprehensive/","https://ceokidsacademy.com/wp-content/uploads/2026/06/thumb.png"),
 ("h","高校生＆大学生の起業講座","高校生&大学生のための起業講座","高校生・大学生","自分のビジネスプランを考えながら短期間で起業センスを身につける","https://ceokidsacademy.com/high_school_university/","https://ceokidsacademy.com/wp-content/uploads/2023/01/hsu-sm.jpg"),
 ("mm","CEOママアカデミー","CEOママアカデミー","ママ","経営者思考の子育てと、親子で自立できる右肩上がりの家族運営を学ぶ","https://ceokidsacademy.com/mama_academy/","https://ceokidsacademy.com/wp-content/uploads/2023/02/mama06-1-scaled.jpeg"),
 ("pp","CEOパパアカデミー","CEOパパアカデミー","パパ","アメリカ富裕層の父親が行っている子育てのエッセンスを学ぶ","https://ceokidsacademy.com/papa_academy/","https://ceokidsacademy.com/wp-content/uploads/2023/01/STEAM07.jpeg"),
 ("oy",None,"初めての親子起業講座","親子","親子起業と親がするべき準備を、豊富なビジネスアイデアとともに学ぶ","https://ceokidsacademy.teachable.com/p/oyakokigyo","https://ceokidsacademy.com/wp-content/uploads/2023/02/015-scaled.jpg"),
 ("pc",None,"CEOペアレンツ倶楽部","ママ・パパ","最新のグローバル教育を知りたいママ達へ","https://ceo-parents.teachable.com/p/parentsclub/","https://ceokidsacademy.com/wp-content/uploads/2023/02/3284972_s.jpg"),
 ("sch","学校向けプログラム","学校向けプログラム","学校","学校への出張授業","https://ceokidsacademy.com/programforschool/",None),
]
out.append("-- ===== コース =====")
for i,(code,old,name,target,desc,url,img) in enumerate(COURSES, 1):
    if old:
        out.append(f"update public.courses set code={q(code)} where code is null and name in ({q(old)},{q(name)});")
    out.append(f"insert into public.courses (code, sort, name, target, description, url, image_url) select {q(code)},{i},{q(name)},{q(target)},{q(desc)},{q(url)},{q(img)} where not exists (select 1 from public.courses where code={q(code)});")
    out.append(f"update public.courses set sort={i}, name={q(name)}, target={q(target)}, description={q(desc)}, url={q(url)}, image_url={q(img)} where code={q(code)};")
out.append("")

# ---- 教室 ----
PREFS = "北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県 新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県".split()
rows = json.load(open(R/"data/classrooms_official.json", encoding="utf-8"))
out.append("-- ===== 教室（公式の教室一覧・各教室ページより。電話・住所・講座・講師など） =====")
for n,(slug,name,region,fm,zip_,addr,access,phone,hours,courses,links,about,teacher,fee) in enumerate(rows, 1):
    addr = re.sub(r"^(\S+?[都道府県])\1", r"\1", addr)  # 「埼玉県埼玉県」の重複を修正
    pref = next((p for p in PREFS if addr.startswith(p)), "海外" if "海外" in addr else None)
    address = None if addr in PREFS or "海外" in addr else addr
    fmt = {1:"online",2:"offline",3:"both"}[fm]
    m = s = w = None
    for u in links.split():
        if re.search(r"maps\.app\.goo\.gl|goo\.gl/maps|share\.google", u): m = m or u
        elif re.search(r"instagram|facebook|lin\.ee", u): s = s or u
        else: w = w or u
    z = zip_.replace("-", "")
    z = f"{z[:3]}-{z[3:]}" if len(z) == 7 else None
    detail = f"https://sys.ceokidsacademy.com/schoolopendetail/{slug}"
    teacher = re.sub(r"\s+", " ", teacher).strip()
    out.append(
      "insert into public.classrooms (slug,sort,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,is_active) values ("
      + ",".join([q(slug), str(n), q(name), q(region), q(pref), q(z), q(address), q(access), q(phone), q(hours), q(fmt), q(teacher), q(m), q(w), q(s), q(about), q(detail), "true"])
      + ") on conflict (slug) do update set sort=excluded.sort,name=excluded.name,region=excluded.region,prefecture=excluded.prefecture,postal_code=excluded.postal_code,address=excluded.address,access=excluded.access,phone=excluded.phone,hours=excluded.hours,format=excluded.format,teacher_name=excluded.teacher_name,map_url=excluded.map_url,website=excluded.website,sns=excluded.sns,intro=excluded.intro,detail_url=excluded.detail_url,is_active=true;")
    codes = [c for c in courses.split(",") if c]
    out.append(f"delete from public.classroom_courses where classroom_id=(select id from public.classrooms where slug={q(slug)});")
    if codes:
        out.append(f"insert into public.classroom_courses (classroom_id, course_id, status) select c.id, k.id, 'running' from public.classrooms c, public.courses k where c.slug={q(slug)} and k.code in ({','.join(q(x) for x in codes)});")
slugs = ",".join(q(r[0]) for r in rows)
out.append(f"-- 公式の教室一覧に掲載がなくなった教室は非表示（削除はしません。本部の管理画面で再表示できます）")
out.append(f"update public.classrooms set is_active=false where slug is not null and slug not in ({slugs});")
out.append("")

# ---- Q&A ----
out.append("-- ===== Q&A回答集（公式サイト「よくあるご質問」より） =====")
out.append("delete from public.faqs where source='official';")
for n,(cat,qq,a) in enumerate(json.load(open(R/"data/faq_official.json", encoding="utf-8")), 1):
    out.append(f"insert into public.faqs (source,category,question,answer,sort,author_name) values ('official',{q(cat)},{q(qq)},{q(a)},{n},'本部（公式サイト）');")
out.append("")

# ---- 記事 ----
out.append("-- ===== 悩み別の集客ページ・ノウハウ（本部資料00〜09をもとに作成） =====")
for f in sorted((R/"data/articles").glob("*.md")):
    t = f.read_text(encoding="utf-8")
    _, fm, body = t.split("---\n", 2)
    meta = dict(l.split(": ", 1) for l in fm.strip().splitlines())
    out.append(f"delete from public.articles where id={q(meta['id'])};")
    out.append(f"insert into public.articles (id,section,category,sort,title,summary,body) values ({q(meta['id'])},{q(meta['section'])},{q(meta['category'])},{meta['sort']},{q(meta['title'])},{q(meta['summary'])},{q(body.strip())});")
(R.parent/"supabase/seed_v2.sql").write_text("\n".join(out) + "\n", encoding="utf-8")
print("ok", len(out))
