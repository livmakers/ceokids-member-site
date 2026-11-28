import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
// パスワード再設定メールのリンク先
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const next = url.searchParams.get('next') || '/';
  if (code) {
    const supabase = await createClient();
    await supabase.auth.exchangeCodeForSession(code);
  }
  return NextResponse.redirect(new URL(next.startsWith('/') ? next + '?reset=1' : '/', req.url));
}
