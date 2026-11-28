import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { FORMAT_LABEL, fmtDate, fmtTime, plus3MonthsJST, todayJST } from '@/lib/format';
import { FormatTag, PageHead } from '@/components/ui';

export const metadata = { title: '全国の加盟教室' };

export default async function ClassroomsPage({ searchParams }: { searchParams: Promise<{ pref?: string; f?: string; id?: string; r?: string; co?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireUser();
  const { data: all } = await supabase.from('classrooms').select('id,name,region,prefecture,postal_code,address,access,phone,hours,format,teacher_name,map_url,website,sns,intro,detail_url,classroom_courses(status,course:courses(id,name,sort))').eq('is_active', true).order('sort');
  const REGIONS = ['北海道・東北', '関東', '中部', '近畿', '中国', '四国', '九州・沖縄', 'その他海外'];
  const prefs = [...new Set((all ?? []).filter((c) => !sp.r || c.region === sp.r).map((c) => c.prefecture).filter(Boolean))];
  const courseOpts = new Map<string, string>();
  (all ?? []).forEach((c: any) => (c.classroom_courses ?? []).forEach((cc: any) => courseOpts.set(cc.course.id, cc.course.name)));
  const list = (all ?? []).filter((c: any) => (!sp.r || c.region === sp.r) && (!sp.pref || c.prefecture === sp.pref) && (!sp.f || c.format === sp.f || (sp.f !== 'both' && c.format === 'both'))
    && (!sp.co || (c.classroom_courses ?? []).some((cc: any) => cc.course.id === sp.co)));
  (all ?? []).forEach((c: any) => c.classroom_courses?.sort((a: any, b: any) => a.course.sort - b.course.sort));
  let detail: any = null; let sched: any[] = [];
  if (sp.id) {
    detail = (all ?? []).find((c) => c.id === sp.id);
    const r = await supabase.from('schedules').select('id,title,date,start_time,format').eq('classroom_id', sp.id).gte('date', todayJST()).lte('date', plus3MonthsJST()).order('date').limit(30);
    sched = r.data ?? [];
  }
  const qs = (o: Record<string, string | undefined>) => '?' + new URLSearchParams(Object.entries({ ...sp, ...o }).filter(([, v]) => v) as any).toString();
  return (
    <>
      <PageHead eyebrow="つながる" title="全国の加盟教室" lead={`${all?.length ?? 0}教室（公式サイトの教室一覧と同じ内容）。地方・都道府県・授業形式・コースで絞り込めます。`} />
      <form className="actions reveal" style={{ marginBottom: 16 }}>
        <select name="r" defaultValue={sp.r ?? ''} style={{ width: 'auto' }}><option value="">すべての地方</option>{REGIONS.map((r) => <option key={r}>{r}</option>)}</select>
        <select name="pref" defaultValue={sp.pref ?? ''} style={{ width: 'auto' }}><option value="">すべての都道府県</option>{prefs.map((p) => <option key={p}>{p}</option>)}</select>
        <select name="f" defaultValue={sp.f ?? ''} style={{ width: 'auto' }}><option value="">すべての形式</option><option value="offline">対面あり</option><option value="online">オンラインあり</option></select>
        <select name="co" defaultValue={sp.co ?? ''} style={{ width: 'auto' }}><option value="">すべてのコース</option>{[...courseOpts].map(([id, n]) => <option key={id} value={id}>{n}</option>)}</select>
        <button className="btn small">絞り込む</button>
      </form>
      {detail && (
        <section className="sheet reveal">
          <h2 className="mt0">{detail.name}</h2>
          <p><FormatTag f={detail.format} /> <span className="muted">{detail.region}</span></p>
          <dl className="facts">
            <dt>住所</dt><dd>{detail.postal_code && `〒${detail.postal_code} `}{detail.address || detail.prefecture}{detail.map_url && <> <a href={detail.map_url} target="_blank" rel="noreferrer">地図</a></>}</dd>
            {detail.access && <><dt>交通案内</dt><dd>{detail.access}</dd></>}
            <dt>電話番号</dt><dd>{detail.phone || <span className="muted">未登録</span>}</dd>
            {detail.hours && <><dt>受付時間</dt><dd>{detail.hours}</dd></>}
            {detail.teacher_name && <><dt>講師</dt><dd>{detail.teacher_name}</dd></>}
            <dt>講座</dt><dd>{(detail.classroom_courses ?? []).map((cc: any) => <span key={cc.course.name} className="tag">{cc.course.name}</span>)}</dd>
            {detail.website && <><dt>Webサイト</dt><dd><a href={detail.website} target="_blank" rel="noreferrer">{detail.website}</a></dd></>}
            {detail.sns && <><dt>SNS</dt><dd><a href={detail.sns} target="_blank" rel="noreferrer">{detail.sns}</a></dd></>}
          </dl>
          {detail.intro && <p className="small" style={{ whiteSpace: 'pre-wrap' }}>{detail.intro}</p>}
          {detail.detail_url && <p className="small"><a href={detail.detail_url} target="_blank" rel="noreferrer">公式サイトの教室ページを見る</a></p>}
          <h3>今後の開催予定</h3>
          <ul className="rows">{sched.map((s) => <li key={s.id}><span className="when">{fmtDate(s.date)}</span><span className="title">{s.title}<span className="sub">{fmtTime(s.start_time)} {FORMAT_LABEL[s.format]}</span></span><span /></li>)}</ul>
          {!sched.length && <p className="muted">登録なし</p>}
          <p className="right mb0"><Link href={qs({ id: undefined })}>閉じる</Link></p>
        </section>
      )}
      <section className="sheet reveal table-wrap">
        <table className="data">
          <thead><tr><th>教室名</th><th>所在地</th><th>電話</th><th>形式</th><th>コース</th></tr></thead>
          <tbody>
            {list.map((c) => (
              <tr key={c.id}>
                <td><Link href={qs({ id: c.id })}>{c.name}</Link></td>
                <td>{c.address || c.prefecture}</td>
                <td style={{ whiteSpace: 'nowrap' }}>{c.phone}</td>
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
