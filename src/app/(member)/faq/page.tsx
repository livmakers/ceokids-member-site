import { requireUser } from '@/lib/auth';
import { Flash, PageHead, Empty } from '@/components/ui';
import Submit from '@/components/Submit';
import { deleteFaq, saveFaq } from '../actions';

export const metadata = { title: 'Q&A回答集' };
const CATS = ['保護者のお悩み', 'カリキュラム', '年齢', '月謝・受講料', '説明会・体験レッスン', '受講方法', 'CEOキッズビジネスコンテスト', 'ママ・パパ向け講座', 'その他'];

export default async function FaqPage({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string; q?: string; c?: string; edit?: string }> }) {
  const sp = await searchParams;
  const { supabase, profile } = await requireUser();
  const { data } = await supabase.from('faqs').select('*').order('sort').order('created_at');
  const kw = (sp.q ?? '').trim();
  const list = (data ?? []).filter((f) => (!sp.c || f.category === sp.c) && (!kw || (f.question + f.answer).includes(kw)));
  const groups = new Map<string, any[]>();
  list.forEach((f) => groups.set(f.category, [...(groups.get(f.category) ?? []), f]));
  const order = [...CATS, ...[...groups.keys()].filter((k) => !CATS.includes(k))];
  const editing = sp.edit ? (data ?? []).find((f) => f.id === sp.edit && (f.author_id === profile.id || profile.role === 'admin')) : null;
  const mine = (f: any) => f.author_id === profile.id || profile.role === 'admin';
  return (
    <>
      <PageHead eyebrow="学ぶ・伝える" title="Q&A回答集" lead="生徒・保護者からよく聞かれる質問と答え方です。公式サイトの「よくあるご質問」に加え、各教室が実際に受けた質問と回答を追加できます。" />
      <Flash msg={sp.msg} err={sp.err} />
      <form className="actions" style={{ marginBottom: 16 }}>
        <input type="search" name="q" defaultValue={kw} placeholder="キーワードで探す（例：振替、年長、料金）" style={{ maxWidth: 360 }} />
        <select name="c" defaultValue={sp.c ?? ''} style={{ width: 'auto' }}><option value="">すべての分類</option>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
        <button className="btn small">探す</button>
      </form>
      <p className="muted small">{list.length}件</p>
      {order.filter((k) => groups.has(k)).map((cat) => (
        <section key={cat} className="sheet">
          <h2>{cat}</h2>
          <div className="qa">
            {groups.get(cat)!.map((f) => (
              <details key={f.id}>
                <summary>{f.question}</summary>
                <div className="ans">
                  <p style={{ whiteSpace: 'pre-wrap' }}>{f.answer}</p>
                  <p className="muted small mb0">
                    {f.source === 'official' ? '出典：公式サイト「よくあるご質問」' : `追加：${f.author_name ?? ''}`}
                    {mine(f) && (f.source !== 'official' || profile.role === 'admin') && <> ／ <a href={`/faq?edit=${f.id}#form`}>編集</a></>}
                  </p>
                  {mine(f) && (f.source !== 'official' || profile.role === 'admin') && (
                    <form action={deleteFaq} className="mb0"><input type="hidden" name="id" value={f.id} /><button className="btn ghost small">削除</button></form>
                  )}
                </div>
              </details>
            ))}
          </div>
        </section>
      ))}
      {!list.length && <Empty>該当する質問はありません。</Empty>}
      <section className="sheet" id="form">
        <h2>{editing ? 'Q&Aを編集する' : '教室で受けた質問を追加する'}</h2>
        <p className="muted small">生徒・保護者の名前など、個人が分かる情報は書かないでください。</p>
        <form action={saveFaq} className="stack">
          {editing && <input type="hidden" name="id" value={editing.id} />}
          <div className="field"><label>分類</label><select name="category" defaultValue={editing?.category ?? 'その他'}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div className="field"><label>質問</label><input type="text" name="question" required maxLength={300} defaultValue={editing?.question ?? ''} placeholder="例：兄弟で一緒に受講できますか？" /></div>
          <div className="field"><label>回答</label><textarea name="answer" required defaultValue={editing?.answer ?? ''} /></div>
          <div className="actions"><Submit>{editing ? '更新する' : '追加する'}</Submit></div>
        </form>
      </section>
    </>
  );
}
