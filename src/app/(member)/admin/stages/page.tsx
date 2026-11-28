import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { fmtDate, STAGE_KIND } from '@/lib/format';
import { Flash, PageHead } from '@/components/ui';
import Submit from '@/components/Submit';
import { deleteStage, saveStage } from '../actions';

export const metadata = { title: '発表の場の管理' };

export default async function AdminStages({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string; edit?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from('stages').select('*').order('event_date', { ascending: false, nullsFirst: true });
  const s = sp.edit ? (data ?? []).find((x) => x.id === sp.edit) : null;
  return (
    <>
      <PageHead eyebrow="Admin / Stages" title="子どもの発表の場" lead="ビジネスコンテスト・発表会など、子どもたちが挑戦できる場を掲載します（本部主催・外部主催どちらも可）。" />
      <Flash msg={sp.msg} err={sp.err} />
      <section className="sheet reveal">
        <ul className="rows">{(data ?? []).map((x) => (
          <li key={x.id}><span className="when">{fmtDate(x.event_date)}</span>
            <span className="title"><Link href={`/admin/stages?edit=${x.id}`}>{x.title}</Link><span className="sub">{STAGE_KIND[x.kind]}｜{x.organizer}{!x.published && '｜非公開'}</span></span>
            <form action={deleteStage}><input type="hidden" name="id" value={x.id} /><Submit className="btn danger small" confirm="削除しますか？">削除</Submit></form></li>))}</ul>
      </section>
      <section className="sheet reveal">
        <h2>{s ? '編集' : '新しく掲載'}</h2>
        <form action={saveStage} className="stack" key={s?.id ?? 'new'}>
          {s && <input type="hidden" name="id" value={s.id} />}
          <div className="grid3">
            <div className="field"><label>種類</label><select name="kind" defaultValue={s?.kind ?? 'contest'}>{Object.entries(STAGE_KIND).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
            <div className="field"><label>主催</label><input type="text" name="organizer" defaultValue={s?.organizer ?? ''} /></div>
            <div className="field"><label>開催日</label><input type="date" name="event_date" defaultValue={s?.event_date ?? ''} /></div>
          </div>
          <div className="field"><label>名称</label><input type="text" name="title" required defaultValue={s?.title} /></div>
          <div className="grid3">
            <div className="field"><label>応募締切</label><input type="date" name="entry_deadline" defaultValue={s?.entry_deadline ?? ''} /></div>
            <div className="field"><label>会場</label><input type="text" name="place" defaultValue={s?.place ?? ''} /></div>
            <div className="field"><label>詳細URL</label><input type="url" name="url" defaultValue={s?.url ?? ''} /></div>
          </div>
          <div className="field"><label>対象</label><input type="text" name="target" defaultValue={s?.target ?? ''} /></div>
          <div className="field"><label>内容</label><textarea name="description" defaultValue={s?.description ?? ''} /></div>
          <label className="choices"><label><input type="checkbox" name="published" defaultChecked={s ? s.published : true} /> 公開する</label></label>
          <div className="actions"><Submit className="btn accent">保存</Submit>{s && <Link href="/admin/stages">新規作成に切り替え</Link>}</div>
        </form>
      </section>
    </>
  );
}
