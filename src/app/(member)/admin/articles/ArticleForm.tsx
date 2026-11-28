import Submit from '@/components/Submit';
import Upload from '@/components/Upload';
import { saveArticle } from '../actions';

export default function ArticleForm({ a, section }: { a?: any; section?: string }) {
  return (
    <form action={saveArticle} className="stack">
      {a && <input type="hidden" name="id" value={a.id} />}
      <div className="grid3">
        <div className="field"><label>掲載ページ</label><select name="section" defaultValue={a?.section ?? section ?? 'marketing'}><option value="marketing">集客ノウハウ</option><option value="knowhow">ノウハウ共有</option></select></div>
        <div className="field"><label>分類</label><input type="text" name="category" defaultValue={a?.category ?? ''} placeholder="例：SNS／クラウドファンディング／NISA" /></div>
        <div className="field"><label>表示順</label><input type="number" name="sort" defaultValue={a?.sort ?? 0} /></div>
      </div>
      <div className="field"><label>タイトル</label><input type="text" name="title" required defaultValue={a?.title} /></div>
      <div className="field"><label>要約（一覧に表示）</label><input type="text" name="summary" defaultValue={a?.summary ?? ''} /></div>
      <div className="field"><label>本文</label><textarea name="body" defaultValue={a?.body ?? ''} style={{ minHeight: 380, fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 14 }} />
        <small>書き方：「## 見出し」で見出し、「- 」で箇条書き、「**太字**」で太字、「1. 」で番号付き。表やリンクも使えます。</small></div>
      <div className="field"><label>添付資料（任意）</label><Upload bucket="articles" folder="files" current={a?.attachment_name} />
        {a?.attachment_path && <label className="choices"><label><input type="checkbox" name="remove_file" /> 添付を外す</label></label>}</div>
      <label className="choices"><label><input type="checkbox" name="published" defaultChecked={a ? a.published : true} /> 公開する（外すと本部だけが見られる下書き）</label></label>
      <div><Submit className="btn accent">保存</Submit></div>
    </form>
  );
}
