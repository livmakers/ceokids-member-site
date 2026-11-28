'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { sendMail } from '@/lib/mail';
import { plus3MonthsJST, str, todayJST } from '@/lib/format';

const back = (path: string, msg: string, key: 'msg' | 'err' = 'msg') => redirect(`${path}?${key}=${encodeURIComponent(msg)}`);

/* ---------- 掲示板 ---------- */
export async function createPost(fd: FormData) {
  const { supabase, profile } = await requireUser();
  const title = str(fd.get('title')); const body = str(fd.get('body'));
  if (!title || !body) back('/board', '件名と本文を入力してください。', 'err');
  const { error } = await supabase.from('posts').insert({
    author_id: profile.id, title, body, category: str(fd.get('category')) || 'お知らせ',
    pinned: profile.role === 'admin' && fd.get('pinned') === 'on',
  });
  if (error) back('/board', '投稿できませんでした：' + error.message, 'err');
  revalidatePath('/board'); back('/board', '投稿しました。');
}
export async function deletePost(fd: FormData) {
  const { supabase } = await requireUser();
  await supabase.from('posts').delete().eq('id', String(fd.get('id')));
  revalidatePath('/board'); back('/board', '削除しました。');
}
export async function togglePin(fd: FormData) {
  const { supabase } = await requireUser();
  await supabase.from('posts').update({ pinned: fd.get('pinned') === 'true' }).eq('id', String(fd.get('id')));
  revalidatePath('/board'); revalidatePath('/');
}
export async function addComment(fd: FormData) {
  const { supabase, profile } = await requireUser();
  const id = String(fd.get('post_id')); const body = str(fd.get('body'));
  if (body) await supabase.from('post_comments').insert({ post_id: id, author_id: profile.id, body });
  revalidatePath(`/board/${id}`); redirect(`/board/${id}`);
}
export async function deleteComment(fd: FormData) {
  const { supabase } = await requireUser();
  const id = String(fd.get('post_id'));
  await supabase.from('post_comments').delete().eq('id', String(fd.get('id')));
  revalidatePath(`/board/${id}`); redirect(`/board/${id}`);
}

/* ---------- 自教室 ---------- */
export async function updateClassroom(fd: FormData) {
  const { supabase, profile } = await requireUser();
  if (!profile.classroom_id) back('/classroom', '教室が未設定です。本部にお問い合わせください。', 'err');
  const { error } = await supabase.from('classrooms').update({
    phone: str(fd.get('phone')), website: str(fd.get('website')), sns: str(fd.get('sns')), intro: str(fd.get('intro')),
    hours: str(fd.get('hours')), access: str(fd.get('access')), teacher_name: str(fd.get('teacher_name')),
  }).eq('id', profile.classroom_id);
  if (error) back('/classroom', '保存できませんでした：' + error.message, 'err');
  revalidatePath('/classroom'); back('/classroom', '教室情報を保存しました。');
}
export async function saveLesson(fd: FormData) {
  const { supabase, profile } = await requireUser();
  const row = {
    classroom_id: profile.classroom_id, title: str(fd.get('title')), format: String(fd.get('format') || 'offline'),
    course_id: str(fd.get('course_id')), target: str(fd.get('target')), price: str(fd.get('price')), description: str(fd.get('description')),
  };
  if (!row.title) back('/classroom', '授業名を入力してください。', 'err');
  const id = str(fd.get('id'));
  const { error } = id ? await supabase.from('lessons').update(row).eq('id', id) : await supabase.from('lessons').insert(row);
  if (error) back('/classroom', '保存できませんでした：' + error.message, 'err');
  revalidatePath('/classroom'); back('/classroom', '授業を保存しました。');
}
export async function deleteLesson(fd: FormData) {
  const { supabase } = await requireUser();
  await supabase.from('lessons').delete().eq('id', String(fd.get('id')));
  revalidatePath('/classroom'); back('/classroom', '授業を削除しました。');
}

/* ---------- 開催日程 ---------- */
export async function saveSchedule(fd: FormData) {
  const { supabase, profile } = await requireUser();
  const date = String(fd.get('date') || '');
  const min = todayJST(); const max = plus3MonthsJST();
  if (profile.role !== 'admin' && (date < min || date > max)) back('/schedule', `日程は ${min} 〜 ${max} の範囲で入力してください。`, 'err');
  const lessonId = str(fd.get('lesson_id'));
  let title = str(fd.get('title'));
  let format = String(fd.get('format') || 'offline');
  if (lessonId) {
    const { data } = await supabase.from('lessons').select('title,format').eq('id', lessonId).single();
    if (!title) title = data?.title ?? null;
    if (format === 'inherit') format = data?.format ?? 'offline';
  }
  if (format === 'inherit') format = 'offline';
  if (!title) back('/schedule', '授業名を入力するか、登録済みの授業を選んでください。', 'err');
  const row = {
    classroom_id: profile.classroom_id, date, title, lesson_id: lessonId,
    start_time: str(fd.get('start_time')), end_time: str(fd.get('end_time')), format,
    place: str(fd.get('place')), capacity: fd.get('capacity') ? Number(fd.get('capacity')) : null, note: str(fd.get('note')),
  };
  // 繰り返し登録（毎週）
  const repeat = Math.min(Number(fd.get('repeat') || 0), 13);
  const rows = [row];
  for (let i = 1; i <= repeat; i++) {
    const d = new Date(date + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 7 * i);
    const ds = d.toISOString().slice(0, 10);
    if (ds > max) break;
    rows.push({ ...row, date: ds });
  }
  const id = str(fd.get('id'));
  const { error } = id ? await supabase.from('schedules').update(row).eq('id', id) : await supabase.from('schedules').insert(rows);
  if (error) back('/schedule', '保存できませんでした：' + error.message, 'err');
  revalidatePath('/schedule'); back('/schedule', `${id ? 1 : rows.length}件の日程を保存しました。`);
}
export async function deleteSchedule(fd: FormData) {
  const { supabase } = await requireUser();
  await supabase.from('schedules').delete().eq('id', String(fd.get('id')));
  revalidatePath('/schedule'); back('/schedule', '日程を削除しました。');
}

/* ---------- 問い合わせ ---------- */
export async function sendInquiry(fd: FormData) {
  const { supabase, profile, classroom, user } = await requireUser();
  const subject = str(fd.get('subject')); const body = str(fd.get('body')); const category = str(fd.get('category'));
  if (!subject || !body) back('/contact', '件名と内容を入力してください。', 'err');
  const { data: row, error } = await supabase.from('inquiries').insert({
    user_id: profile.id, classroom_id: profile.classroom_id, subject, body, category,
  }).select('id').single();
  if (error) back('/contact', '送信できませんでした：' + error.message, 'err');
  const text = [
    '加盟教室会員サイトから問い合わせが届きました。', '',
    `教室　：${classroom?.name ?? '（未設定）'}`, `担当者：${profile.display_name ?? ''}`, `メール：${user.email}`,
    `電話　：${profile.phone ?? ''}`, `種別　：${category ?? ''}`, `件名　：${subject}`, '', body, '',
    `管理画面：${process.env.NEXT_PUBLIC_SITE_URL}/admin/inquiries`,
  ].join('\n');
  const r = await sendMail({ to: process.env.INQUIRY_TO || 'info@ceokidsacademy.com', subject: `【会員サイト問い合わせ】${classroom?.name ?? ''}｜${subject}`, text, replyTo: user.email });
  if (r.ok && row) {
    // 送信済みフラグは本部権限でのみ更新可能なため、管理用クライアントで記録
    const { createAdminClient } = await import('@/lib/supabase/admin');
    await createAdminClient().from('inquiries').update({ mail_sent: true }).eq('id', row.id);
  }
  revalidatePath('/contact');
  back('/contact', r.ok ? '本部へ送信しました。担当者よりご連絡します。' : '受付は完了しました（本部の管理画面に記録済み）。メール通知は未設定のため、本部が管理画面で確認します。');
}

/* ---------- アカウント ---------- */
export async function updateAccount(fd: FormData) {
  const { supabase, profile } = await requireUser();
  const { error } = await supabase.from('profiles').update({
    display_name: str(fd.get('display_name')), phone: str(fd.get('phone')), line_id: str(fd.get('line_id')),
    notify_channel: String(fd.get('notify_channel') || 'email'),
  }).eq('id', profile.id);
  if (error) back('/account', '保存できませんでした：' + error.message, 'err');
  revalidatePath('/account'); back('/account', '保存しました。');
}
export async function changePassword(fd: FormData) {
  const { supabase } = await requireUser();
  const p = String(fd.get('password') || ''); const p2 = String(fd.get('password2') || '');
  if (p.length < 8) back('/account', 'パスワードは8文字以上にしてください。', 'err');
  if (p !== p2) back('/account', '確認用パスワードが一致しません。', 'err');
  const { error } = await supabase.auth.updateUser({ password: p });
  if (error) back('/account', '変更できませんでした：' + error.message, 'err');
  back('/account', 'パスワードを変更しました。');
}

/* ---------- Q&A回答集 ---------- */
export async function saveFaq(fd: FormData) {
  const { supabase, profile } = await requireUser();
  const question = str(fd.get('question')); const answer = str(fd.get('answer'));
  if (!question || !answer) back('/faq', '質問と回答を入力してください。', 'err');
  const id = str(fd.get('id'));
  const row = { category: str(fd.get('category')) || 'その他', question, answer };
  const { error } = id
    ? await supabase.from('faqs').update({ ...row, updated_at: new Date().toISOString() }).eq('id', id)
    : await supabase.from('faqs').insert({ ...row, author_id: profile.id, source: 'classroom' });
  if (error) back('/faq', '保存できませんでした：' + error.message, 'err');
  revalidatePath('/faq'); back('/faq', id ? '更新しました。' : '回答集に追加しました。');
}
export async function deleteFaq(fd: FormData) {
  const { supabase } = await requireUser();
  await supabase.from('faqs').delete().eq('id', String(fd.get('id')));
  revalidatePath('/faq'); back('/faq', '削除しました。');
}

/* ---------- 実施報告・アンケート・感想文 ---------- */
export async function createReport(fd: FormData) {
  const { supabase, profile } = await requireUser();
  const kind = String(fd.get('kind'));
  const title = str(fd.get('title')); const body = str(fd.get('body'));
  const path = str(fd.get('file_path'));
  if (!['curriculum', 'survey', 'essay'].includes(kind)) back('/reports/new', '種類を選んでください。', 'err');
  if (!title || (!body && !path)) back(`/reports/new?kind=${kind}`, 'タイトルと、本文またはファイルを入れてください。', 'err');
  if (path && !path.startsWith(profile.id + '/')) back('/reports/new', 'ファイルの保存先が正しくありません。', 'err');
  const classroom_id = profile.role === 'admin' ? (str(fd.get('classroom_id')) || profile.classroom_id) : profile.classroom_id;
  if (!classroom_id && profile.role !== 'admin') back('/reports/new', '教室が未設定です。本部にお問い合わせください。', 'err');
  const { data, error } = await supabase.from('reports').insert({
    kind, title, body: body ?? '', classroom_id, author_id: profile.id,
    course_id: str(fd.get('course_id')), held_on: str(fd.get('held_on')),
    attachment_path: path, attachment_name: str(fd.get('file_name')),
  }).select('id').single();
  if (error) back(`/reports/new?kind=${kind}`, '投稿できませんでした：' + error.message, 'err');
  revalidatePath('/reports'); redirect(`/reports/${data!.id}?msg=${encodeURIComponent('投稿しました。')}`);
}
export async function deleteReport(fd: FormData) {
  const { supabase } = await requireUser();
  const { data } = await supabase.from('reports').select('attachment_path').eq('id', String(fd.get('id'))).single();
  await supabase.from('reports').delete().eq('id', String(fd.get('id')));
  if (data?.attachment_path) await supabase.storage.from('reports').remove([data.attachment_path]);
  revalidatePath('/reports'); back('/reports', '削除しました。');
}
