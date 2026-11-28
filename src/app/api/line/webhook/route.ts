import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { replyLine, verifyLineSignature } from '@/lib/line';

/** LINE公式アカウントのWebhook：会員が連携コードを送ると、そのLINEアカウントを会員に紐づける */
export async function POST(req: Request) {
  const raw = await req.text();
  if (!verifyLineSignature(raw, req.headers.get('x-line-signature'))) return new NextResponse('invalid signature', { status: 401 });
  const body = JSON.parse(raw);
  const db = createAdminClient();
  for (const ev of body.events ?? []) {
    const uid = ev.source?.userId;
    if (!uid) continue;
    if (ev.type === 'message' && ev.message?.type === 'text') {
      const code = String(ev.message.text).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (code.length === 6) {
        const { data } = await db.from('profiles').select('id,display_name').eq('line_link_code', code).maybeSingle();
        if (data) {
          await db.from('profiles').update({ line_user_id: uid }).eq('id', data.id);
          await replyLine(ev.replyToken, `${data.display_name ?? ''}さん、会員サイトとのLINE連携が完了しました。本部からの連絡がこちらにも届きます。`);
          continue;
        }
        await replyLine(ev.replyToken, '連携コードが見つかりませんでした。会員サイトの「アカウント設定」に表示されているコードをご確認ください。');
      }
    }
    if (ev.type === 'unfollow') await db.from('profiles').update({ line_user_id: null }).eq('line_user_id', uid);
  }
  return NextResponse.json({ ok: true });
}
