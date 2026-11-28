import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { FORMAT_LABEL, fmtDate, fmtTime, plus3MonthsJST, todayJST } from '@/lib/format';
import { FormatTag, PageHead } from '@/components/ui';

export const metadata = { title: '全国の加盟教室' };

export default async function ClassroomsPage({ searchParams }: { searchParams: Promise<{ pref?: string; f?: string; id?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireUser();
  const { data: all } = await supabase.from('classrooms').select('id,name,prefecture,address,format,website,sns,classroom_courses(status,course:courses(name))').eq('is_active', true).order('sort');
  const prefs = [...new Set((all ?? []).map((c) => c.prefecture).filter(Boolean))];
  const list = (all ?? []).filter((c) => (!sp.pref || c.prefecture === sp.pref) && (!sp.f || c.format === sp.f || (sp.f !== 'both' && c.format === 'both')));
  let detail: any = null; let sched: any[] = [];
  if (sp.id) {
    detail = (all ?? []).find((c) => c.id === sp.id);
    const r = await supabase.from('schedules').select('id,title,date,start_time,format').eq('classroom_id', sp.id).gte('date', todayJST()).lte('date', plus3MonthsJST()).order('date').limit(30);
    sched = r.data ?? [];
  }
  const qs = (o: Record<string, string | undefined>) => '?' + new URLSearchParams(Object.entries({ ...sp, ...o }).filter(([, v]) => v) as any).toString();
  return (
    <>
      <PageHead eyebrow="Network" title="全国の加盟教室" lead={`${all?.length ?? 0}教室。都道府県・授業形式で絞り込めます。`} />
      <form className="actions reveal" style={{ marginBottom: 16 }}>
        <select name="pref" defaultValue={sp.pref ?? ''} style={{ width: 'auto' }}><option value="">すべての地域</option>{prefs.map((p) => <option key={p}>{p}</option>)}</select>
        <select name="f" defaultValue={sp.f ?? ''} style={{ width: 'auto' }}><option value="">すべての形式</option><option value="offline">対面あり</option><option value="online">オンラインあり</option></select>
        <button className="btn small">絞り込む</button>
      </form>
      {detail && (
        <section className="sheet reveal">
          <h2 className="mt0">{detail.name}</h2>
          <p>{detail.address || detail.prefecture} <FormatTag f={detail.format} /></p>
          <p>{(detail.classroom_courses ?? []).map((cc: any) => <span key={cc.course.name} className="tag">{cc.course.name}</span>)}</p>
          {detail.website && <p><a href={detail.website} target="_blank" rel="noreferrer">{detail.website}</a></p>}
          <h3>今後の開催予定</h3>
          <ul className="rows">{sched.map((s) => <li key={s.id}><span className="when">{fmtDate(s.date)}</span><span className="title">{s.title}<span className="sub">{fmtTime(s.start_time)} {FORMAT_LABEL[s.format]}</span></span><span /></li>)}</ul>
          {!sched.length && <p className="muted">登録なし</p>}
          <p className="right mb0"><Link href={qs({ id: undefined })}>閉じる</Link></p>
        </section>
      )}
      <section className="sheet reveal table-wrap">
        <table className="data">
          <thead><tr><th>教室名</th><th>地域</th><th>形式</th><th>コース</th></tr></thead>
          <tbody>
            {list.map((c) => (
              <tr key={c.id}>
                <td><Link href={qs({ id: c.id })}>{c.name}</Link></td>
                <td>{c.address || c.prefecture}</td>
                <td><FormatTag f={c.format} /></td>
                <td>{(c.classroom_courses ?? []).map((cc: any) => <span key={cc.course.name} className="tag muted">{cc.course.name}</span>)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
