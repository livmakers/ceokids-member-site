import { requireAdmin } from '@/lib/auth';
import { CHANNEL_LABEL, fmtDateTime } from '@/lib/format';
import { Flash, PageHead } from '@/components/ui';
import Submit from '@/components/Submit';
import { broadcast } from '../actions';

export const metadata = { title: '一斉配信' };

export default async function BroadcastPage({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const [{ data: rooms }, { data: hist }, { data: ppl }] = await Promise.all([
    supabase.from('classrooms').select('id,name,prefecture').eq('is_active', true).order('sort'),
    supabase.from('broadcasts').select('*').order('created_at', { ascending: false }).limit(20),
    supabase.from('profiles').select('email,line_user_id').eq('role', 'member').not('classroom_id', 'is', null),
  ]);
  const nMail = (ppl ?? []).filter((p) => p.email).length; const nLine = (ppl ?? []).filter((p) => p.line_user_id).length;
  return (
    <>
      <PageHead eyebrow="Admin / Broadcast" title="一斉配信" lead={`教室アカウントへメール・LINEで一斉に連絡します。現在の宛先：メール ${nMail}件／LINE連携 ${nLine}件。`} />
      <Flash msg={sp.msg} err={sp.err} />
      {!process.env.RESEND_API_KEY && <div className="notice warn">メール送信の鍵（RESEND_API_KEY）が未設定のため、メールは送信されません。</div>}
      {!process.env.LINE_CHANNEL_ACCESS_TOKEN && <div className="notice warn">LINEの鍵（LINE_CHANNEL_ACCESS_TOKEN）が未設定のため、LINEは送信されません。</div>}
      <section className="sheet reveal">
        <form action={broadcast} className="stack">
          <div className="field"><label>件名</label><input type="text" name="title" required maxLength={100} /></div>
          <div className="field"><label>本文</label><textarea name="body" required style={{ minHeight: 200 }} /><small>LINEは5,000文字まで。会員サイトのURLが自動で末尾に付きます。</small></div>
          <div className="field"><span>配信方法</span>
            <div className="choices">
              {(['preferred', 'email', 'line', 'both'] as const).map((c) => <label key={c}><input type="radio" name="channel" value={c} defaultChecked={c === 'preferred'} /> {c === 'preferred' ? '各教室の希望に合わせる（推奨）' : c === 'both' ? 'メールとLINE両方' : `${CHANNEL_LABEL[c]}のみ`}</label>)}
            </div>
            <small>「希望に合わせる」：アカウント設定で選んだ方法で届けます。LINE希望でも未連携の場合はメールで届けます。</small>
          </div>
          <div className="field"><span>配信先</span>
            <div className="choices"><label><input type="radio" name="target" value="all" defaultChecked /> 全教室</label><label><input type="radio" name="target" value="some" /> 教室を選ぶ（下で選択）</label></div>
            <details className="fold"><summary>教室を選択する</summary>
              <div className="choices" style={{ maxHeight: 260, overflowY: 'auto', marginTop: 8 }}>
                {(rooms ?? []).map((r) => <label key={r.id} style={{ width: '46%' }}><input type="checkbox" name="classroom_ids" value={r.id} /> {r.name}</label>)}
              </div>
            </details>
          </div>
          <label className="choices"><label><input type="checkbox" name="also_post" defaultChecked /> 同じ内容を掲示板にも掲載する</label></label>
          <div><Submit className="btn accent" confirm="この内容で一斉配信します。送信後は取り消せません。よろしいですか？">一斉配信する</Submit></div>
        </form>
      </section>
      <section className="sheet reveal">
        <h2>配信履歴</h2>
        <ul className="rows">{(hist ?? []).map((h) => (
          <li key={h.id}><span className="when">{fmtDateTime(h.created_at)}</span>
            <span className="title">{h.title}<span className="sub">{CHANNEL_LABEL[h.channel]}｜{h.target_classroom_ids ? `${h.target_classroom_ids.length}教室` : '全教室'}｜メール {h.email_count}・LINE {h.line_count}{h.errors ? '｜エラーあり' : ''}</span></span><span /></li>))}</ul>
        {!hist?.length && <p className="muted">まだ配信はありません。</p>}
      </section>
    </>
  );
}
