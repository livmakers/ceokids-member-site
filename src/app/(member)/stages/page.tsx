import { requireUser } from '@/lib/auth';
import { fmtDate, STAGE_KIND, todayJST } from '@/lib/format';
import { PageHead, Empty } from '@/components/ui';

export const metadata = { title: '子どもの発表の場' };

function Stage({ s }: { s: any }) {
  return (
    <article className="sheet reveal">
      <p className="mb0"><span className="tag solid">{STAGE_KIND[s.kind]}</span>{s.organizer && <span className="muted">主催：{s.organizer}</span>}</p>
      <h2 style={{ marginTop: 8 }}>{s.title}</h2>
      <table className="data"><tbody>
        {s.event_date && <tr><th>開催日</th><td>{fmtDate(s.event_date)}</td></tr>}
        {s.entry_deadline && <tr><th>応募締切</th><td>{fmtDate(s.entry_deadline)}</td></tr>}
        {s.place && <tr><th>会場</th><td>{s.place}</td></tr>}
        {s.target && <tr><th>対象</th><td>{s.target}</td></tr>}
      </tbody></table>
      {s.description && <p style={{ marginTop: 14, whiteSpace: 'pre-wrap' }}>{s.description}</p>}
      {s.url && <p className="mb0"><a className="btn ghost small" href={s.url} target="_blank" rel="noreferrer">詳細・応募ページ</a></p>}
    </article>
  );
}

export default async function StagesPage() {
  const { supabase } = await requireUser();
  const today = todayJST();
  const { data } = await supabase.from('stages').select('*').order('event_date', { ascending: true, nullsFirst: false });
  const upcoming = (data ?? []).filter((s) => !s.event_date || s.event_date >= today);
  const past = (data ?? []).filter((s) => s.event_date && s.event_date < today).reverse();
  const events = upcoming.filter((s) => s.event_date).map((s) => ({
    '@context': 'https://schema.org', '@type': 'Event', name: s.title, startDate: s.event_date,
    location: s.place ? { '@type': 'Place', name: s.place } : undefined, organizer: s.organizer ? { '@type': 'Organization', name: s.organizer } : undefined, url: s.url || undefined,
  }));
  return (
    <>
      {events.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(events) }} />}
      <PageHead eyebrow="Stages" title="子どもの発表の場" lead="ビジネスコンテストや発表会など、子どもたちが挑戦できる場の情報です。生徒・保護者への案内にご活用ください。" />
      <h2 className="reveal">これからの予定</h2>
      {upcoming.length ? upcoming.map((s) => <Stage key={s.id} s={s} />) : <Empty>現在、掲載中の予定はありません。本部が随時追加します。</Empty>}
      {past.length > 0 && (<><h2 className="reveal">これまでの開催</h2>{past.map((s) => <Stage key={s.id} s={s} />)}</>)}
    </>
  );
}
