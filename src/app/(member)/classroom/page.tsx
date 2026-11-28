import { requireUser } from '@/lib/auth';
import { FORMAT_LABEL } from '@/lib/format';
import { Flash, FormatChoice, FormatTag, PageHead, Empty } from '@/components/ui';
import Submit from '@/components/Submit';
import { deleteLesson, saveLesson, updateClassroom } from '../actions';

export const metadata = { title: '自教室の情報' };

function LessonForm({ courses, l }: { courses: any[]; l?: any }) {
  return (
    <form action={saveLesson} className="stack">
      {l && <input type="hidden" name="id" value={l.id} />}
      <div className="grid2">
        <div className="field"><label>授業名</label><input type="text" name="title" required defaultValue={l?.title} placeholder="例：土曜 起業家ベーシック（年長〜小2）" /></div>
        <div className="field"><label>対応コース</label>
          <select name="course_id" defaultValue={l?.course_id ?? ''}><option value="">（選択しない）</option>{courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        </div>
      </div>
      <FormatChoice value={l?.format ?? 'offline'} />
      <div className="grid2">
        <div className="field"><label>対象</label><input type="text" name="target" defaultValue={l?.target} placeholder="例：年長〜小学2年生" /></div>
        <div className="field"><label>料金（任意）</label><input type="text" name="price" defaultValue={l?.price} placeholder="例：月額 11,000円（税込）" /></div>
      </div>
      <div className="field"><label>内容</label><textarea name="description" defaultValue={l?.description} style={{ minHeight: 90 }} /></div>
      <div><Submit>{l ? '変更を保存' : '授業を登録'}</Submit></div>
    </form>
  );
}

export default async function ClassroomPage({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string }> }) {
  const sp = await searchParams;
  const { supabase, profile, classroom } = await requireUser();
  if (!classroom) return (<><PageHead eyebrow="教室運営" title="自教室の情報" /><div className="notice warn">このアカウントには教室が紐づいていません。{profile.role === 'admin' ? '本部アカウントは「教室・アカウント」から各教室を管理できます。' : '本部にお問い合わせください。'}</div></>);
  const [{ data: cc }, { data: lessons }, { data: courses }] = await Promise.all([
    supabase.from('classroom_courses').select('status,started_on,course:courses(id,name,target,url)').eq('classroom_id', classroom.id),
    supabase.from('lessons').select('*,course:courses(name)').eq('classroom_id', classroom.id).order('created_at'),
    supabase.from('courses').select('id,name').order('sort'),
  ]);
  return (
    <>
      <PageHead eyebrow="教室運営" title={classroom.name} lead={`${classroom.prefecture ?? ''} ${classroom.address ?? ''}`}>
        <p><FormatTag f={classroom.format} /></p>
      </PageHead>
      <Flash msg={sp.msg} err={sp.err} />
      <div className="split">
        <section className="sheet reveal">
          <h2>契約・開催コース</h2>
          <p className="muted">本部が登録しています。変更は本部へお問い合わせください。</p>
          <ul className="rows">
            {(cc ?? []).map((r: any) => (
              <li key={r.course.id}>
                <span className="when">{r.status === 'running' ? <span className="tag solid">開催中</span> : <span className="tag">契約中</span>}</span>
                <span className="title">{r.course.url ? <a href={r.course.url} target="_blank" rel="noreferrer">{r.course.name}</a> : r.course.name}<span className="sub">{r.course.target}</span></span><span />
              </li>
            ))}
          </ul>
          {!cc?.length && <Empty>まだ登録がありません。</Empty>}
        </section>
        <section className="sheet reveal">
          <h2>教室の連絡先・紹介</h2>
          <form action={updateClassroom} className="stack">
            <div className="field"><label>電話番号</label><input type="tel" name="phone" defaultValue={classroom.phone ?? ''} /></div>
            <div className="field"><label>Webサイト</label><input type="url" name="website" defaultValue={classroom.website ?? ''} placeholder="https://" /></div>
            <div className="field"><label>SNS（Instagram等のURL）</label><input type="text" name="sns" defaultValue={classroom.sns ?? ''} /></div>
            <div className="field"><label>受付時間</label><input type="text" name="hours" defaultValue={classroom.hours ?? ''} placeholder="例：平日10時〜17時（電話受付時間）" /></div>
            <div className="field"><label>交通案内</label><input type="text" name="access" defaultValue={classroom.access ?? ''} placeholder="例：〇〇駅から徒歩5分" /></div>
            <div className="field"><label>講師名</label><input type="text" name="teacher_name" defaultValue={classroom.teacher_name ?? ''} /></div>
            <div className="field"><label>教室紹介</label><textarea name="intro" defaultValue={classroom.intro ?? ''} style={{ minHeight: 90 }} /></div>
            <div><Submit>保存</Submit></div>
          </form>
        </section>
      </div>
      <section className="sheet reveal">
        <h2>登録している授業</h2>
        <p className="muted">オンライン・対面・両方のどれで実施できるかを授業ごとに登録します。登録した授業は日程入力で選べます。</p>
        <ul className="rows">
          {(lessons ?? []).map((l: any) => (
            <li key={l.id}>
              <span className="when"><FormatTag f={l.format} /></span>
              <span className="title">{l.title}<span className="sub">{[l.course?.name, l.target, l.price].filter(Boolean).join('｜')}</span>
                <details className="fold"><summary>編集する</summary><LessonForm courses={courses ?? []} l={l} /></details>
              </span>
              <form action={deleteLesson}><input type="hidden" name="id" value={l.id} /><Submit className="btn danger small" confirm="この授業を削除しますか？">削除</Submit></form>
            </li>
          ))}
        </ul>
        {!lessons?.length && <Empty>まだ授業が登録されていません。</Empty>}
        <h3>授業を追加</h3>
        <LessonForm courses={courses ?? []} />
      </section>
      <p className="muted">授業形式の表示：{Object.values(FORMAT_LABEL).join('／')}</p>
    </>
  );
}
