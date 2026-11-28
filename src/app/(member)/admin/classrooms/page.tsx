import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { Flash, FormatChoice, FormatTag, PageHead } from '@/components/ui';
import Submit from '@/components/Submit';
import { saveClassroom } from '../actions';

export const metadata = { title: '教室・アカウント管理' };

export default async function AdminClassrooms({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string; q?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const [{ data: rooms }, { data: profs }] = await Promise.all([
    supabase.from('classrooms').select('id,name,prefecture,format,is_active,sort,classroom_courses(count)').order('sort'),
    supabase.from('profiles').select('classroom_id,line_user_id').eq('role', 'member'),
  ]);
  const acc = new Map<string, { n: number; line: number }>();
  (profs ?? []).forEach((p) => { if (!p.classroom_id) return; const a = acc.get(p.classroom_id) ?? { n: 0, line: 0 }; a.n++; if (p.line_user_id) a.line++; acc.set(p.classroom_id, a); });
  const list = (rooms ?? []).filter((r) => !sp.q || r.name.includes(sp.q) || (r.prefecture ?? '').includes(sp.q));
  return (
    <>
      <PageHead eyebrow="Admin / Classrooms" title="教室・アカウント" lead="教室をクリックすると、ログインアカウントの発行・契約コースの登録ができます。" />
      <Flash msg={sp.msg} err={sp.err} />
      <form className="actions reveal" style={{ marginBottom: 16 }}><input type="text" name="q" defaultValue={sp.q} placeholder="教室名・都道府県で検索" style={{ maxWidth: 320 }} /><button className="btn small">検索</button></form>
      <section className="sheet reveal table-wrap">
        <table className="data">
          <thead><tr><th>No.</th><th>教室名</th><th>地域</th><th>形式</th><th>コース</th><th>アカウント</th><th>LINE連携</th></tr></thead>
          <tbody>{list.map((r: any) => (
            <tr key={r.id}>
              <td>{r.sort}</td>
              <td><Link href={`/admin/classrooms/${r.id}`}>{r.name}</Link>{!r.is_active && <span className="tag muted">休止</span>}</td>
              <td>{r.prefecture}</td><td><FormatTag f={r.format} /></td>
              <td>{r.classroom_courses?.[0]?.count ?? 0}</td>
              <td>{acc.get(r.id)?.n ?? <span className="tag warn">未発行</span>}</td>
              <td>{acc.get(r.id)?.line ?? 0}</td>
            </tr>
          ))}</tbody>
        </table>
      </section>
      <section className="sheet reveal">
        <h2>教室を追加</h2>
        <form action={saveClassroom} className="stack">
          <div className="grid3">
            <div className="field"><label>教室名</label><input type="text" name="name" required /></div>
            <div className="field"><label>都道府県</label><input type="text" name="prefecture" /></div>
            <div className="field"><label>表示順</label><input type="number" name="sort" defaultValue={(rooms?.length ?? 0) + 1} /></div>
          </div>
          <div className="field"><label>住所</label><input type="text" name="address" /></div>
          <FormatChoice value="both" />
          <div><Submit>教室を登録</Submit></div>
        </form>
      </section>
    </>
  );
}
