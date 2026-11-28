'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import { sendBulkMail } from '@/lib/mail';
import { sendLineMulticast } from '@/lib/line';
import { str } from '@/lib/format';

const go = (path: string, msg: string, key: 'msg' | 'err' = 'msg'): never => redirect(`${path}${path.includes('?') ? '&' : '?'}${key}=${encodeURIComponent(msg)}`);
async function db() { const s = await requireAdmin(); return { db: createAdminClient(), me: s.profile }; }
const num = (v: FormDataEntryValue | null) => (v === null || v === '' ? null : Number(v));

/* ---------- 教室 ---------- */
export async function saveClassroom(fd: FormData) {
  const { db: d } = await db();
  const id = str(fd.get('id'));
  const row = {
    name: str(fd.get('name')), slug: str(fd.get('slug')), prefecture: str(fd.get('prefecture')), address: str(fd.get('address')),
    format: String(fd.get('format') || 'both'), operator_name: str(fd.get('operator_name')), phone: str(fd.get('phone')),
    website: str(fd.get('website')), sns: str(fd.get('sns')), intro: str(fd.get('intro')), is_active: fd.get('is_active') !== 'off',
    region: str(fd.get('region')), postal_code: str(fd.get('postal_code')), teacher_name: str(fd.get('teacher_name')),
    access: str(fd.get('access')), hours: str(fd.get('hours')), map_url: str(fd.get('map_url')), detail_url: str(fd.get('detail_url')),
    sort: num(fd.get('sort')) ?? 0,
  };
  if (!row.name) go('/admin/classrooms', '教室名は必須です。', 'err');
  if (id) {
    const { error } = await d.from('classrooms').update(row).eq('id', id);
    if (error) go(`/admin/classrooms/${id}`, error.message, 'err');
    revalidatePath('/admin/classrooms'); go(`/admin/classrooms/${id}`, '教室情報を保存しました。');
  }
  const { data, error } = await d.from('classrooms').insert(row).select('id').single();
  if (error) go('/admin/classrooms', error.message, 'err');
  go(`/admin/classrooms/${data.id}`, '教室を登録しました。続けてアカウントとコースを設定してください。');
}
export async function deleteClassroom(fd: FormData) {
  const { db: d } = await db();
  await d.from('classrooms').delete().eq('id', String(fd.get('id')));
  revalidatePath('/admin/classrooms'); go('/admin/classrooms', '教室を削除しました。');
}
export async function saveClassroomCourses(fd: FormData) {
  const { db: d } = await db();
  const id = String(fd.get('classroom_id'));
  const { data: courses } = await d.from('courses').select('id');
  const rows = (courses ?? []).map((c) => ({ c, v: String(fd.get(`course_${c.id}`) || '') })).filter((x) => x.v)
    .map((x) => ({ classroom_id: id, course_id: x.c.id, status: x.v }));
  await d.from('classroom_courses').delete().eq('classroom_id', id);
  if (rows.length) { const { error } = await d.from('classroom_courses').insert(rows); if (error) go(`/admin/classrooms/${id}`, error.message, 'err'); }
  revalidatePath(`/admin/classrooms/${id}`); go(`/admin/classrooms/${id}`, 'コースを保存しました。');
}

/* ---------- アカウント（ログインID） ---------- */
export async function createMember(fd: FormData) {
  const { db: d } = await db();
  const classroomId = str(fd.get('classroom_id'));
  const back = classroomId ? `/admin/classrooms/${classroomId}` : '/admin/classrooms';
  const email = str(fd.get('email')); const password = String(fd.get('password') || '');
  if (!email || password.length < 8) go(back, 'メールアドレスと8文字以上の初期パスワードを入力してください。', 'err');
  const { data, error } = await d.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { display_name: str(fd.get('display_name')) } });
  if (error) go(back, 'アカウント作成に失敗：' + error.message, 'err');
  await d.from('profiles').upsert({
    id: data.user.id, email, display_name: str(fd.get('display_name')) || email.split('@')[0],
    classroom_id: classroomId, role: fd.get('role') === 'admin' ? 'admin' : 'member', line_id: str(fd.get('line_id')),
  });
  revalidatePath(back); go(back, `アカウントを作成しました（${email}）。初期パスワードを教室へお伝えください。`);
}
export async function updateMember(fd: FormData) {
  const { db: d, me } = await db();
  const id = String(fd.get('id')); const back = String(fd.get('back') || '/admin/classrooms');
  const role = fd.get('role') === 'admin' ? 'admin' : 'member';
  if (id === me.id && role !== 'admin') go(back, '自分自身の本部権限は外せません。', 'err');
  await d.from('profiles').update({ display_name: str(fd.get('display_name')), line_id: str(fd.get('line_id')), role, classroom_id: str(fd.get('classroom_id')) }).eq('id', id);
  const pw = String(fd.get('password') || '');
  if (pw) {
    if (pw.length < 8) go(back, 'パスワードは8文字以上にしてください。', 'err');
    await d.auth.admin.updateUserById(id, { password: pw });
  }
  revalidatePath(back); go(back, 'アカウントを更新しました。');
}
export async function deleteMember(fd: FormData) {
  const { db: d, me } = await db();
  const id = String(fd.get('id')); const back = String(fd.get('back') || '/admin/classrooms');
  if (id === me.id) go(back, '自分自身は削除できません。', 'err');
  await d.auth.admin.deleteUser(id);
  revalidatePath(back); go(back, 'アカウントを削除しました。');
}

/* ---------- コース ---------- */
export async function saveCourse(fd: FormData) {
  const { db: d } = await db();
  const id = str(fd.get('id'));
  const row = { name: str(fd.get('name')), target: str(fd.get('target')), description: str(fd.get('description')), url: str(fd.get('url')), image_url: str(fd.get('image_url')), sort: num(fd.get('sort')) ?? 0 };
  if (!row.name) go('/admin/courses', 'コース名は必須です。', 'err');
  const { error } = id ? await d.from('courses').update(row).eq('id', id) : await d.from('courses').insert(row);
  if (error) go('/admin/courses', error.message, 'err');
  revalidatePath('/admin/courses'); go('/admin/courses', 'コースを保存しました。');
}
export async function deleteCourse(fd: FormData) {
  const { db: d } = await db();
  await d.from('courses').delete().eq('id', String(fd.get('id')));
  revalidatePath('/admin/courses'); go('/admin/courses', 'コースを削除しました。');
}

/* ---------- 記事 ---------- */
export async function saveArticle(fd: FormData) {
  const { db: d } = await db();
  const id = str(fd.get('id'));
  const row: any = {
    section: String(fd.get('section') || 'marketing'), category: str(fd.get('category')), title: str(fd.get('title')),
    summary: str(fd.get('summary')), body: String(fd.get('body') || ''), published: fd.get('published') === 'on',
    sort: num(fd.get('sort')) ?? 0, updated_at: new Date().toISOString(),
  };
  const fp = str(fd.get('file_path')); if (fp) { row.attachment_path = fp; row.attachment_name = str(fd.get('file_name')); }
  if (fd.get('remove_file') === 'on') { row.attachment_path = null; row.attachment_name = null; }
  if (!row.title) go('/admin/articles', 'タイトルは必須です。', 'err');
  if (id) { const { error } = await d.from('articles').update(row).eq('id', id); if (error) go(`/admin/articles/${id}`, error.message, 'err'); revalidatePath('/', 'layout'); go(`/admin/articles/${id}`, '保存しました。'); }
  const { data, error } = await d.from('articles').insert(row).select('id').single();
  if (error) go('/admin/articles', error.message, 'err');
  revalidatePath('/', 'layout'); go(`/admin/articles/${data.id}`, '記事を作成しました。');
}
export async function deleteArticle(fd: FormData) {
  const { db: d } = await db();
  await d.from('articles').delete().eq('id', String(fd.get('id')));
  revalidatePath('/', 'layout'); go('/admin/articles', '記事を削除しました。');
}

/* ---------- 発表の場 ---------- */
export async function saveStage(fd: FormData) {
  const { db: d } = await db();
  const id = str(fd.get('id'));
  const row = {
    title: str(fd.get('title')), kind: String(fd.get('kind') || 'contest'), organizer: str(fd.get('organizer')), target: str(fd.get('target')),
    entry_deadline: str(fd.get('entry_deadline')), event_date: str(fd.get('event_date')), place: str(fd.get('place')), url: str(fd.get('url')),
    description: str(fd.get('description')), published: fd.get('published') === 'on',
  };
  if (!row.title) go('/admin/stages', 'タイトルは必須です。', 'err');
  const { error } = id ? await d.from('stages').update(row).eq('id', id) : await d.from('stages').insert(row);
  if (error) go('/admin/stages', error.message, 'err');
  revalidatePath('/stages'); go('/admin/stages', '保存しました。');
}
export async function deleteStage(fd: FormData) {
  const { db: d } = await db();
  await d.from('stages').delete().eq('id', String(fd.get('id')));
  revalidatePath('/stages'); go('/admin/stages', '削除しました。');
}

/* ---------- 発信素材 ---------- */
export async function saveMaterial(fd: FormData) {
  const { db: d } = await db();
  const id = str(fd.get('id'));
  const row: any = {
    kind: String(fd.get('kind') || 'other'), title: str(fd.get('title')), description: str(fd.get('description')), caption: str(fd.get('caption')),
    external_url: str(fd.get('external_url')), published_on: str(fd.get('published_on')),
  };
  const fp = str(fd.get('file_path')); if (fp) { row.file_path = fp; row.file_name = str(fd.get('file_name')); }
  if (!row.title) go('/admin/materials', 'タイトルは必須です。', 'err');
  const { error } = id ? await d.from('materials').update(row).eq('id', id) : await d.from('materials').insert(row);
  if (error) go('/admin/materials', error.message, 'err');
  revalidatePath('/materials'); go('/admin/materials', '保存しました。');
}
export async function deleteMaterial(fd: FormData) {
  const { db: d } = await db();
  const { data } = await d.from('materials').select('file_path').eq('id', String(fd.get('id'))).single();
  if (data?.file_path) await d.storage.from('materials').remove([data.file_path]);
  await d.from('materials').delete().eq('id', String(fd.get('id')));
  revalidatePath('/materials'); go('/admin/materials', '削除しました。');
}

/* ---------- 契約書 ---------- */
export async function saveContract(fd: FormData) {
  const { db: d } = await db();
  const id = str(fd.get('id'));
  const row: any = {
    classroom_id: str(fd.get('classroom_id')), title: str(fd.get('title')), signed_on: str(fd.get('signed_on')),
    expires_on: str(fd.get('expires_on')), note: str(fd.get('note')),
  };
  const fp = str(fd.get('file_path')); if (fp) { row.file_path = fp; row.file_name = str(fd.get('file_name')); }
  if (!row.classroom_id || !row.title) go('/admin/contracts', '教室と契約書名は必須です。', 'err');
  if (!id && !fp) go('/admin/contracts', '契約書ファイルを選択してください。', 'err');
  const { error } = id ? await d.from('contracts').update(row).eq('id', id) : await d.from('contracts').insert(row);
  if (error) go('/admin/contracts', error.message, 'err');
  revalidatePath('/admin/contracts'); go('/admin/contracts', '契約書を保存しました。');
}
export async function deleteContract(fd: FormData) {
  const { db: d } = await db();
  const { data } = await d.from('contracts').select('file_path').eq('id', String(fd.get('id'))).single();
  if (data?.file_path) await d.storage.from('contracts').remove([data.file_path]);
  await d.from('contracts').delete().eq('id', String(fd.get('id')));
  revalidatePath('/admin/contracts'); go('/admin/contracts', '契約書を削除しました。');
}

/* ---------- 問い合わせ ---------- */
export async function setInquiryStatus(fd: FormData) {
  const { db: d } = await db();
  await d.from('inquiries').update({ status: String(fd.get('status')) }).eq('id', String(fd.get('id')));
  revalidatePath('/admin/inquiries');
}

/* ---------- 一斉配信 ---------- */
export async function broadcast(fd: FormData) {
  const { db: d, me } = await db();
  const title = str(fd.get('title')); const body = str(fd.get('body'));
  const channel = String(fd.get('channel') || 'preferred');
  if (!title || !body) go('/admin/broadcast', '件名と本文を入力してください。', 'err');
  const target = fd.get('target') === 'some' ? fd.getAll('classroom_ids').map(String) : null;
  if (target && !target.length) go('/admin/broadcast', '配信先の教室を選んでください。', 'err');

  let q = d.from('profiles').select('email,line_user_id,notify_channel,classroom_id').eq('role', 'member').not('classroom_id', 'is', null);
  if (target) q = q.in('classroom_id', target);
  const { data: people } = await q;
  const emails = new Set<string>(); const lines = new Set<string>();
  for (const p of people ?? []) {
    const wantMail = channel === 'email' || channel === 'both' || (channel === 'preferred' && (p.notify_channel !== 'line' || !p.line_user_id));
    const wantLine = channel === 'line' || channel === 'both' || (channel === 'preferred' && p.notify_channel !== 'email');
    if (wantMail && p.email) emails.add(p.email);
    if (wantLine && p.line_user_id) lines.add(p.line_user_id);
  }
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? '';
  const errors: string[] = [];
  let emailCount = 0; let lineCount = 0;
  if (emails.size) {
    const r = await sendBulkMail([...emails], `【CEOキッズアカデミー本部】${title}`, `${body}\n\n――――――――――\n会員サイト：${site}\nCEOキッズアカデミー本部（info@ceokidsacademy.com）`);
    emailCount = r.sent; if (r.error) errors.push(r.error);
  }
  if (lines.size) {
    const r = await sendLineMulticast([...lines], `【本部より】${title}\n\n${body}\n\n会員サイト：${site}`);
    lineCount = r.sent; if (r.error) errors.push(r.error);
  }
  if (fd.get('also_post') === 'on') await d.from('posts').insert({ author_id: me.id, category: '重要連絡', title, body, pinned: false });
  await d.from('broadcasts').insert({ title, body, channel, target_classroom_ids: target, email_count: emailCount, line_count: lineCount, errors: errors.join('\n') || null, created_by: me.id });
  revalidatePath('/admin/broadcast');
  const summary = `配信しました：メール ${emailCount}件／LINE ${lineCount}件。`;
  if (errors.length) go('/admin/broadcast', summary + ' 一部エラー：' + errors.join(' / '), 'err');
  go('/admin/broadcast', summary);
}
