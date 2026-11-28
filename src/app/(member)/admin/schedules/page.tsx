import { requireAdmin } from '@/lib/auth';
import { fmtDate, fmtTime, plus3MonthsJST, todayJST } from '@/lib/format';
import { FormatTag, PageHead } from '@/components/ui';

export const metadata = { title: '全教室の日程' };

export default async function AdminSchedules({ searchParams }: { searchParams: Promise<{ classroom?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const today = todayJST(); const max = plus3MonthsJST();
  const { data: rooms } = await supabase.from('classrooms').select('id,name').eq('is_active', true).order('sort');
  let q = supabase.from('schedules').select('*,classroom:classrooms(name)').gte('date', today).lte('date', max).order('date').order('start_time').limit(1000);
  if (sp.classroom) q = q.eq('classroom_id', sp.classroom);
  const { data } = await q;
  const entered = new Set((data ?? []).map((s) => s.classroom_id));
  const missing = sp.classroom ? [] : (rooms ?? []).filter((r) => !entered.has(r.id));
  return (
    <>
      <PageHead eyebrow="Admin / Schedules" title="全教室の開催日程" lead={`${fmtDate(today)} 〜 ${fmtDate(max)}｜${data?.length ?? 0}件`} />
      <form className="actions reveal" style={{ marginBottom: 16 }}>
        <select name="classroom" defaultValue={sp.classroom ?? ''} style={{ maxWidth: 360 }}><option value="">すべての教室</option>{(rooms ?? []).map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select>
        <button className="btn small">絞り込む</button>
      </form>
      {missing.length > 0 && <div className="notice warn reveal">日程が未入力の教室（{missing.length}）：{missing.map((r) => r.name).join('、')}</div>}
      <section className="sheet reveal table-wrap">
        <table className="data"><thead><tr><th>日付</th><th>時間</th><th>教室</th><th>授業</th><th>形式</th><th>会場</th></tr></thead>
          <tbody>{(data ?? []).map((s: any) => (
            <tr key={s.id}><td>{fmtDate(s.date)}</td><td>{fmtTime(s.start_time)}{s.end_time ? `〜${fmtTime(s.end_time)}` : ''}</td><td>{s.classroom?.name}</td><td>{s.title}</td><td><FormatTag f={s.format} /></td><td>{s.place}</td></tr>))}</tbody>
        </table>
      </section>
    </>
  );
}
