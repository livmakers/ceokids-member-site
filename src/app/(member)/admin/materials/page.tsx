import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { fmtDate, MATERIAL_KIND, todayJST } from '@/lib/format';
import { Flash, PageHead } from '@/components/ui';
import Submit from '@/components/Submit';
import Upload from '@/components/Upload';
import { deleteMaterial, saveMaterial } from '../actions';

export const metadata = { title: '発信素材の管理' };

export default async function AdminMaterials({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string; edit?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from('materials').select('*').order('published_on', { ascending: false });
  const m = sp.edit ? (data ?? []).find((x) => x.id === sp.edit) : null;
  return (
    <>
      <PageHead eyebrow="Admin / Materials" title="SNS発信素材" lead="ビジネスコンテスト結果・メディア掲載など、各教室がSNSで使える画像・資料と投稿例文を配布します。" />
      <Flash msg={sp.msg} err={sp.err} />
      <section className="sheet reveal">
        <ul className="rows">{(data ?? []).map((x) => (
          <li key={x.id}><span className="when">{fmtDate(x.published_on)}</span>
            <span className="title"><Link href={`/admin/materials?edit=${x.id}`}>{x.title}</Link><span className="sub">{MATERIAL_KIND[x.kind]}｜{x.file_name ? `ファイル：${x.file_name}` : 'ファイル未登録'}</span></span>
            <form action={deleteMaterial}><input type="hidden" name="id" value={x.id} /><Submit className="btn danger small" confirm="素材とファイルを削除します。よろしいですか？">削除</Submit></form></li>))}</ul>
      </section>
      <section className="sheet reveal">
        <h2>{m ? '編集' : '素材を追加'}</h2>
        <form action={saveMaterial} className="stack" key={m?.id ?? 'new'}>
          {m && <input type="hidden" name="id" value={m.id} />}
          <div className="grid3">
            <div className="field"><label>種類</label><select name="kind" defaultValue={m?.kind ?? 'contest'}>{Object.entries(MATERIAL_KIND).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
            <div className="field"><label>掲載日</label><input type="date" name="published_on" defaultValue={m?.published_on ?? todayJST()} /></div>
            <div className="field"><label>元ページURL（任意）</label><input type="url" name="external_url" defaultValue={m?.external_url ?? ''} /></div>
          </div>
          <div className="field"><label>タイトル</label><input type="text" name="title" required defaultValue={m?.title} /></div>
          <div className="field"><label>説明</label><input type="text" name="description" defaultValue={m?.description ?? ''} /></div>
          <div className="field"><label>SNS投稿の例文</label><textarea name="caption" defaultValue={m?.caption ?? ''} style={{ minHeight: 100 }} /></div>
          <div className="field"><label>ファイル（画像・PDF・動画など）</label><Upload bucket="materials" folder={m?.kind ?? 'files'} current={m?.file_name} /></div>
          <div className="actions"><Submit className="btn accent">保存</Submit>{m && <Link href="/admin/materials">新規作成に切り替え</Link>}</div>
        </form>
      </section>
    </>
  );
}
