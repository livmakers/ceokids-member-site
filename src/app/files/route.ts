import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

/** ファイルのダウンロード。権限チェックはファイル置き場側（Storageのルール）で行う：契約書は本部のみ */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const bucket = url.searchParams.get('b') || '';
  const path = url.searchParams.get('p') || '';
  const name = url.searchParams.get('n') || undefined;
  if (!['contracts', 'materials', 'articles', 'reports'].includes(bucket) || !path) return new NextResponse('Not found', { status: 404 });
  const supabase = await createClient();
  const { data, error } = await supabase.storage.from(bucket).createSignedUrl(path, 60, { download: name || true });
  if (error || !data) return new NextResponse('このファイルを閲覧する権限がありません。', { status: 403 });
  return NextResponse.redirect(data.signedUrl);
}
