import { requireAdmin } from '@/lib/auth';
import { fmtDate, todayJST } from '@/lib/format';
import { Flash, PageHead } from '@/components/ui';
import Submit from '@/components/Submit';
import Upload from '@/components/Upload';
import { deleteContract, saveContract } from '../actions';

export const metadata = { title: '契約書' };

export default async function ContractsPage({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string; classroom?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data: rooms } = await supabase.from('classrooms').select('id,name').order('sort');
  let q = supabase.from('contracts').select('*,classroom:classrooms(name)').order('signed_on', { ascending: false, nullsFirst: false });
  if (sp.classroom) q = q.eq('classroom_id', sp.classroom);
  const { data } = await q;
  const today = todayJST();
  const soon = new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10);
  return (
    <>
      <PageHead eyebrow="Admin / Contracts" title="契約書の保管" lead="本部アカウントだけが閲覧できます（加盟教室は自教室の契約書も見られません）。" />
      <Flash msg={sp.msg} err={sp.err} />
      <form className="actions reveal" style={{ marginBottom: 16 }}>
        <select name="classroom" defaultValue={sp.classroom ?? ''} style={{ maxWidth: 360 }}><option value="">すべての教室</option>{(rooms ?? []).map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select>
        <button className="btn small">絞り込む</button>
      </form>
      <section className="sheet reveal table-wrap">
        <table className="data">
          <thead><tr><th>教室</th><th>契約書</th><th>締結日</th><th>期限</th><th>ファイル</th><th></th></tr></thead>
          <tbody>{(data ?? []).map((k: any) => (
            <tr key={k.id}>
              <td>{k.classroom?.name}</td><td>{k.title}{k.note && <div className="muted">{k.note}</div>}</td><td>{fmtDate(k.signed_on)}</td>
              <td>{fmtDate(k.expires_on)} {k.expires_on && k.expires_on < today ? <span className="tag warn">期限切れ</span> : k.expires_on && k.expires_on <= soon ? <span className="tag warn">90日以内</span> : null}</td>
              <td>{k.file_path && <a className="btn ghost small" href={`/files?b=contracts&p=${encodeURIComponent(k.file_path)}&n=${encodeURIComponent(k.file_name || 'contract.pdf')}`}>開く</a>}</td>
              <td><form action={deleteContract}><input type="hidden" name="id" value={k.id} /><Submit className="btn danger small" confirm="契約書ファイルを完全に削除します。元に戻せません。よろしいですか？">削除</Submit></form></td>
            </tr>))}</tbody>
        </table>
        {!data?.length && <p className="muted">契約書はまだ登録されていません。</p>}
      </section>
      <section className="sheet reveal">
        <h2>契約書を登録</h2>
        <form action={saveContract} className="stack">
          <div className="grid2">
            <div className="field"><label>教室</label><select name="classroom_id" required defaultValue={sp.classroom ?? ''}><option value="">選択してください</option>{(rooms ?? []).map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select></div>
            <div className="field"><label>契約書名</label><input type="text" name="title" required placeholder="例：フランチャイズ加盟契約書" /></div>
          </div>
          <div className="grid2">
            <div className="field"><label>締結日</label><input type="date" name="signed_on" /></div>
            <div className="field"><label>契約期限</label><input type="date" name="expires_on" /></div>
          </div>
          <div className="field"><label>ファイル（PDF推奨）</label><Upload bucket="contracts" folder={sp.classroom || 'common'} /></div>
          <div className="field"><label>メモ</label><input type="text" name="note" /></div>
          <div><Submit className="btn accent">契約書を保存</Submit></div>
        </form>
      </section>
    </>
  );
}
