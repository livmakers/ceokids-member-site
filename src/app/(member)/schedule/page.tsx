import { requireUser } from '@/lib/auth';
import { fmtDate, fmtTime, plus3MonthsJST, todayJST } from '@/lib/format';
import { Flash, FormatChoice, FormatTag, PageHead, Empty } from '@/components/ui';
import Submit from '@/components/Submit';
import { deleteSchedule, saveSchedule } from '../actions';

export const metadata = { title: '開催日程' };

function Calendar({ month, items, today }: { month: string; items: any[]; today: string }) {
  const [y, m] = month.split('-').map(Number);
  const first = new Date(Date.UTC(y, m - 1, 1)); const startDow = first.getUTCDay();
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells: (string | null)[] = Array(startDow).fill(null);
  for (let d = 1; d <= days; d++) cells.push(`${month}-${String(d).padStart(2, '0')}`);
  while (cells.length % 7) cells.push(null);
  return (
    <div style={{ marginBottom: 24 }}>
      <h3>{y}年{m}月</h3>
      <div className="cal">
        {['日', '月', '火', '水', '木', '金', '土'].map((w) => <div key={w} className="dow">{w}</div>)}
        {cells.map((c, i) => c ? (
          <div key={i} className={`${c < today ? 'off' : ''} ${c === today ? 'today' : ''}`}>
            {Number(c.slice(8))}
            {items.filter((s) => s.date === c).map((s) => <span key={s.id} className={`ev ${s.format}`} title={s.title}>{fmtTime(s.start_time)} {s.title}</span>)}
          </div>
        ) : <div key={i} className="off" />)}
      </div>
    </div>
  );
}

export default async function SchedulePage({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string }> }) {
  const sp = await searchParams;
  const { supabase, profile, classroom } = await requireUser();
  const today = todayJST(); const max = plus3MonthsJST();
  if (!classroom) return (<><PageHead eyebrow="Schedule" title="開催日程" /><div className="notice warn">教室が紐づいていないため入力できません。本部は「全教室の日程」で一覧を確認できます。</div></>);
  const [{ data: items }, { data: lessons }] = await Promise.all([
    supabase.from('schedules').select('*').eq('classroom_id', classroom.id).gte('date', today).lte('date', max).order('date').order('start_time'),
    supabase.from('lessons').select('id,title,format').eq('classroom_id', classroom.id).order('created_at'),
  ]);
  const months: string[] = [];
  const [ty, tm] = today.split('-').map(Number);
  for (let i = 0; i < 4; i++) { const d = new Date(Date.UTC(ty, tm - 1 + i, 1)); const s = d.toISOString().slice(0, 7); if (s <= max.slice(0, 7)) months.push(s); }
  return (
    <>
      <PageHead eyebrow="Schedule" title="開催日程（今後3ヶ月）" lead={`${fmtDate(today)} 〜 ${fmtDate(max)} の開催予定を入力します。本部・他教室も閲覧できます。`} />
      <Flash msg={sp.msg} err={sp.err} />
      <section className="sheet reveal">
        <h2>日程を追加</h2>
        <form action={saveSchedule} className="stack">
          <div className="grid3">
            <div className="field"><label>開催日</label><input type="date" name="date" required min={today} max={max} /></div>
            <div className="field"><label>開始</label><input type="time" name="start_time" /></div>
            <div className="field"><label>終了</label><input type="time" name="end_time" /></div>
          </div>
          <div className="grid2">
            <div className="field"><label>登録済みの授業から選ぶ</label>
              <select name="lesson_id"><option value="">（選択しない）</option>{(lessons ?? []).map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}</select>
              <small>授業は「自教室の情報」で登録できます。</small>
            </div>
            <div className="field"><label>授業名（選ばない場合に入力）</label><input type="text" name="title" placeholder="例：体験会／起業家ベーシック 第5回" /></div>
          </div>
          <FormatChoice inherit />
          <div className="grid3">
            <div className="field"><label>会場・URL</label><input type="text" name="place" /></div>
            <div className="field"><label>定員</label><input type="number" name="capacity" min={0} /></div>
            <div className="field"><label>毎週くり返し</label>
              <select name="repeat" defaultValue="0"><option value="0">くり返さない</option>{[3, 5, 7, 11, 13].map((n) => <option key={n} value={n}>{`以後 ${n} 週（同じ曜日）`}</option>)}</select>
            </div>
          </div>
          <div className="field"><label>備考</label><input type="text" name="note" /></div>
          <div><Submit>日程を登録</Submit></div>
        </form>
      </section>
      <section className="sheet reveal">
        <h2>カレンダー</h2>
        <p className="muted"><span className="tag offline">対面</span><span className="tag online">オンライン</span><span className="tag both">両方</span></p>
        {months.map((m) => <Calendar key={m} month={m} items={items ?? []} today={today} />)}
      </section>
      <section className="sheet reveal">
        <h2>登録済みの日程（{items?.length ?? 0}件）</h2>
        <ul className="rows">
          {(items ?? []).map((s: any) => (
            <li key={s.id}>
              <span className="when">{fmtDate(s.date)}</span>
              <span className="title">{s.title}<span className="sub">{fmtTime(s.start_time)}{s.end_time ? `〜${fmtTime(s.end_time)}` : ''} <FormatTag f={s.format} /> {s.place} {s.capacity ? `定員${s.capacity}名` : ''} {s.note}</span></span>
              <form action={deleteSchedule}><input type="hidden" name="id" value={s.id} /><Submit className="btn danger small" confirm="この日程を削除しますか？">削除</Submit></form>
            </li>
          ))}
        </ul>
        {!items?.length && <Empty>まだ日程がありません。</Empty>}
      </section>
    </>
  );
}
