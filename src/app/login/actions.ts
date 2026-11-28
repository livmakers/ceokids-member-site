'use server';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function signIn(_: any, fd: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(fd.get('email') || '').trim(),
    password: String(fd.get('password') || ''),
  });
  if (error) return { error: 'メールアドレスまたはパスワードが正しくありません。' };
  const next = String(fd.get('next') || '/');
  redirect(next.startsWith('/') && !next.startsWith('//') ? next : '/');
}

export async function resetPassword(_: any, fd: FormData) {
  const supabase = await createClient();
  const email = String(fd.get('email') || '').trim();
  if (!email) return { error: 'メールアドレスを入力してください。' };
  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/account`,
  });
  return { ok: '登録されているアドレスであれば、再設定用のメールを送信しました。' };
}
