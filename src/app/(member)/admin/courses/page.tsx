import { requireAdmin } from '@/lib/auth';
import { Flash, PageHead } from '@/components/ui';
import Submit from '@/components/Submit';
import { deleteCourse, saveCourse } from '../actions';

export const metadata = { title: 'コース管理' };

function CourseForm({ c, sort }: { c?: any; sort?: number }) {
  return (
    <form action={saveCourse} className="stack">
      {c && <input type="hidden" name="id" value={c.id} />}
      <div className="grid3">
        <div className="field"><label>コース名</label><input type="text" name="name" required defaultValue={c?.name} /></div>
        <div className="field"><label>対象</label><input type="text" name="target" defaultValue={c?.target ?? ''} /></div>
        <div className="field"><label>表示順</label><input type="number" name="sort" defaultValue={c?.sort ?? sort} /></div>
      </div>
      <div className="field"><label>紹介ページURL</label><input type="url" name="url" defaultValue={c?.url ?? ''} /></div>
      <div className="field"><label>画像URL（コース一覧に表示）</label><input type="url" name="image_url" defaultValue={c?.image_url ?? ''} /></div>
      <div className="field"><label>説明</label><input type="text" name="description" defaultValue={c?.description ?? ''} /></div>
      <div><Submit>{c ? '更新' : 'コースを追加'}</Submit></div>
    </form>
  );
}

export default async function AdminCourses({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from('courses').select('*,classroom_courses(count)').order('sort');
  return (
    <>
      <PageHead eyebrow="本部管理" title="コース" lead="本部のコースマスタです。各教室への割り当ては「教室・アカウント」から行います。" />
      <Flash msg={sp.msg} err={sp.err} />
      <section className="sheet reveal">
        <ul className="rows">{(data ?? []).map((c: any) => (
          <li key={c.id}><span className="when">{c.sort}</span>
            <span className="title">{c.name}<span className="sub">{c.target}｜導入教室 {c.classroom_courses?.[0]?.count ?? 0}</span>
              <details className="fold"><summary>編集</summary><CourseForm c={c} /></details></span>
            <form action={deleteCourse}><input type="hidden" name="id" value={c.id} /><Submit className="btn danger small" confirm="このコースを削除すると、各教室への割り当ても消えます。よろしいですか？">削除</Submit></form>
          </li>))}</ul>
      </section>
      <section className="sheet reveal"><h2>コースを追加</h2><CourseForm sort={(data?.length ?? 0) + 1} /></section>
    </>
  );
}
