import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { REPORT_KIND, todayJST } from '@/lib/format';
import { Flash, PageHead } from '@/components/ui';
import Submit from '@/components/Submit';
import Upload from '@/components/Upload';
import { createReport } from '../../actions';

export const metadata = { title: '報告を投稿' };
const HINT: Record<string, string> = {
  curriculum: '例）実施した回・テーマ／参加人数／子どもたちの様子／うまくいった工夫／次回への改善点',
  survey: '例）回答数／満足度／よかった点／要望・改善点（自由記述はそのまま貼り付けOK。名前は消してください）',
  essay: '例）学年／感想文の本文（名前はイニシャルにするか消してください）',
};

export default async function NewReport({ searchParams }: { searchParams: Promise<{ kind?: string; err?: string }> }) {
  const sp = await searchParams;
  const kind = sp.kind && REPORT_KIND[sp.kind] ? sp.kind : 'curriculum';
  const { supabase, profile } = await requireUser();
  const [{ data: courses }, { data: rooms }] = await Promise.all([
    supabase.from('courses').select('id,name').order('sort'),
    profile.role === 'admin' ? supabase.from('classrooms').select('id,name').eq('is_active', true).order('sort') : Promise.resolve({ data: [] as any[] }),
  ]);
  return (
    <>
      <p className="muted"><Link href="/reports">← 一覧に戻る</Link></p>
      <PageHead eyebrow="実施報告・アンケート" title={`${REPORT_KIND[kind]}を投稿`} />
      <Flash err={sp.err} />
      <div className="notice">投稿は全国の加盟教室が閲覧できます。生徒・保護者の氏名、顔写真、連絡先などの個人情報は載せないでください（掲載許可を得ている場合を除く）。</div>
      <section className="sheet">
        <form action={createReport} className="stack">
          <div className="field"><label>種類</label>
            <select name="kind" defaultValue={kind}>{Object.entries(REPORT_KIND).map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select>
          </div>
          {profile.role === 'admin' && (
            <div className="field"><label>教室（本部のみ選択）</label>
              <select name="classroom_id" defaultValue=""><option value="">（本部として投稿）</option>{(rooms ?? []).map((r: any) => <option key={r.id} value={r.id}>{r.name}</option>)}</select>
            </div>
          )}
          <div className="grid2">
            <div className="field"><label>コース</label>
              <select name="course_id" defaultValue=""><option value="">（選択しない）</option>{(courses ?? []).map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
            </div>
            <div className="field"><label>実施日・回収日</label><input type="date" name="held_on" defaultValue={todayJST()} /></div>
          </div>
          <div className="field"><label>タイトル</label><input type="text" name="title" required maxLength={120} placeholder="例：アドバンス第12回「価格の決め方」実施報告" /></div>
          <div className="field"><label>本文</label><textarea name="body" placeholder={HINT[kind]} style={{ minHeight: 200 }} /></div>
          <div className="field"><label>ファイル（任意：アンケート集計表・感想文の画像やPDFなど）</label><Upload bucket="reports" folder={profile.id} /></div>
          <div className="actions"><Submit>投稿する</Submit></div>
        </form>
      </section>
    </>
  );
}
