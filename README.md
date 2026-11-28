# CEOキッズアカデミー 加盟教室 会員サイト

加盟教室（54教室）専用の会員サイトです。本部は管理画面からすべての情報を更新できます。

## できること

| 誰が | 機能 |
|---|---|
| 全員 | メールアドレス＋パスワードでログイン／パスワード再設定 |
| 加盟教室 | 掲示板（投稿・返信）／自教室の情報・授業登録（オンライン・対面・両方）／今後3ヶ月の開催日程入力（毎週くり返し可）／集客ノウハウ・ノウハウ共有（クラウドファンディング・NISA）／子どもの発表の場／SNS発信素材のダウンロード／全国の加盟教室一覧／本部への問い合わせ（info@ceokidsacademy.com に届く）／LINE連携・受け取り方法の選択 |
| 本部のみ | 教室・ログインアカウント発行／契約・開催コースの登録／メール・LINEの一斉配信／契約書の保管（本部だけ閲覧可）／記事・発表の場・発信素材の更新／全教室の日程一覧（未入力教室の表示）／問い合わせ管理 |

## 使っている仕組み（たとえると）

- **Next.js**：お店の「建物と内装」（画面）
- **Supabase**：お店の「金庫と受付名簿」（データ・ログイン・ファイル置き場）。権限はデータベース側で鍵をかけているため、画面を細工しても契約書は教室から見えません
- **Vercel**：建物を建てる「土地」（公開場所）
- **Resend**：「郵便屋さん」（メール送信）
- **LINE Messaging API**：「LINEの配達員」（LINE送信）

## 公開手順（初回のみ・約60分）

```
① Supabase 作成 → ② データ投入 → ③ GitHubに置く → ④ Vercel で公開 → ⑤ 本部アカウント作成 → ⑥ メール・LINE の鍵登録
```

### ① Supabase（無料プランで開始可）
1. https://supabase.com でプロジェクト作成（Region は Tokyo）
2. Project Settings → API から次の3つを控える：Project URL／anon key／service_role key（※service_role は絶対に外部に出さない）
3. Authentication → URL Configuration の Site URL に公開URL（例 https://member.ceokidsacademy.com）を入れる

### ② データ投入
SQL Editor を開き、`supabase/setup_all.sql` の中身を全部貼り付けて「Run」。
→ 表・権限ルール・54教室・11コース・初期記事が入ります。

### ③ GitHub
非公開リポジトリ（推奨名 `ceokids-member-site`）を作り、このフォルダ一式を置く。

### ④ Vercel
1. https://vercel.com で GitHub のリポジトリを Import
2. Environment Variables に `.env.example` の項目を登録（値は①⑥で控えたもの）
3. Deploy → 発行されたURLで表示確認。独自ドメイン（例 member.ceokidsacademy.com）は Settings → Domains で設定

### ⑤ 最初の本部アカウント
パソコンでこのフォルダを開き `.env.local` に①の値を入れて：
```
npm install
node scripts/create-admin.mjs info@ceokidsacademy.com 初期パスワード 本部
```
（または Supabase の Authentication で利用者を追加 → SQL Editor で `update profiles set role='admin' where email='そのアドレス';`）

以降の教室アカウントは、本部が管理画面「教室・アカウント」から発行できます。

### ⑥ メールとLINE（鍵が必要な部分）
| 用途 | 取得場所 | 環境変数 |
|---|---|---|
| 問い合わせ通知・一斉メール | Resend（ceokidsacademy.com のドメイン認証が必要） | `RESEND_API_KEY` `MAIL_FROM` |
| LINE一斉配信 | LINE Developers で Messaging API チャネル作成 | `LINE_CHANNEL_ACCESS_TOKEN` `LINE_CHANNEL_SECRET` `NEXT_PUBLIC_LINE_ADD_URL` |

LINE Developers の Webhook URL に `https://公開URL/api/line/webhook` を設定し「Webhookの利用」をオン。
教室は「アカウント設定」に出る6桁の連携コードを公式LINEに送るだけで連携完了します（LINE IDの文字列だけでは一斉送信できない仕様のため、この方式にしています）。

鍵が未設定でもサイトは動きます（問い合わせは管理画面に記録され、配信はスキップされます）。

## ランニングコストの目安【要確認：各社の最新料金】
- Supabase：無料プランから開始可（容量や停止条件あり。本番運用は Pro 推奨）
- Vercel：Hobby は非商用向け。事業利用は Pro プラン
- Resend：無料枠あり（月の送信数上限あり）
- LINE公式アカウント：無料プランは月の送信数に上限あり。54教室へ月数回以上送るなら有料プラン
- 継続課金の AI API は使用していません

## ローカルで動かす（開発者向け）
```
npm install
cp .env.example .env.local   # 値を記入
npm run dev
```

## 追加機能 v2（2026-11-28）
- コース一覧（/courses）、Q&A回答集（/faq）、実施報告・保護者アンケート・生徒の感想文（/reports）
- 集客ノウハウに「悩みから探す」11ページ、ノウハウ共有に「クラウドファンディング」「法人設立」
- 教室情報を公式の教室一覧（46教室）から取り込み（電話・住所・交通案内・受付時間・講座・講師）

**新しく作る場合**：`supabase/setup_all.sql` を1回実行するだけです（v2も含まれています）。
**すでに初版を入れている場合**：SQL Editor で `supabase/migration_v2.sql` → `supabase/seed_v2.sql` の順に実行してください。
データを作り直すときは `python3 scripts/gen_seed_v2.py` で `seed_v2.sql` を再生成できます（元データは `scripts/data/`）。
