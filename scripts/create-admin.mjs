// 最初の本部アカウントを作成するスクリプト
// 使い方: node scripts/create-admin.mjs メールアドレス パスワード 表示名
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
for (const f of ['.env.local', '.env']) if (fs.existsSync(f)) for (const l of fs.readFileSync(f, 'utf8').split('\n')) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2]; }
const [email, password, name = '本部'] = process.argv.slice(2);
if (!email || !password || password.length < 8) { console.error('使い方: node scripts/create-admin.mjs メール パスワード(8文字以上) 表示名'); process.exit(1); }
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { display_name: name } });
if (error) { console.error('作成失敗:', error.message); process.exit(1); }
const { error: e2 } = await db.from('profiles').upsert({ id: data.user.id, email, display_name: name, role: 'admin' });
if (e2) { console.error('権限設定失敗:', e2.message); process.exit(1); }
console.log('本部アカウントを作成しました:', email);
