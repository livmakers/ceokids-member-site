import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { CHANNEL_LABEL, fmtDate } from '@/lib/format';
import { Flash, FormatChoice, PageHead } from '@/components/ui';
import Submit from '@/components/Submit';
import { createMember, deleteClassroom, deleteMember, saveClassroom, saveClassroomCourses, updateMember } from '../../actions';

export default async function AdminClassroom({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ msg?: string; err?: string }> }) {
  const { id } = await params; const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data: c } = await supabase.from('classrooms').select('*').eq('id', id).single();
  if (!c) notFound();
  const [{ data: courses }, { data: cc }, { data: members }, { data: contracts }, { data: lessons }] = await Promise.all([
    supabase.from('courses').select('*').order('sort'),
    supabase.from('classroom_courses').select('*').eq('classroom_id', id),
    supabase.from('profiles').select('*').eq('classroom_id', id).order('created_at'),
    supabase.from('contracts').select('id,title,signed_on,expires_on').eq('classroom_id', id).order('signed_on', { ascending: false }),
    supabase.from('lessons').select('title,format').eq('classroom_id', id),
  ]);
  const status = new Map((cc ?? []).map((r) => [r.course_id, r.status]));
  const back = `/admin/classrooms/${id}`;
  return (
    <>
      <p className="muted"><Link href="/admin/classrooms">← 教室一覧</Link></p>
      <PageHead eyebrow="本部管理" title={c.name} lead={`${c.prefecture ?? ''} ${c.address ?? ''}`} />
      <Flash msg={sp.msg} err={sp.err} />

      <section className="sheet reveal">
        <h2>ログインアカウント</h2>
        <p className="muted">教室の先生がログインするためのメールアドレスとパスワードです。1教室に複数人も登録できます。</p>
        <ul className="rows">
          {(members ?? []).map((m) => (
            <li key={m.id}>
              <span className="when">{m.role === 'admin' ? <span className="tag solid">本部</span> : <span className="tag">教室</span>}</span>
              <span className="title">{m.display_name}<span className="sub">{m.email}｜LINE ID：{m.line_id || '―'}｜LINE連携：{m.line_user_id ? '済' : '未'}｜受取：{CHANNEL_LABEL[m.notify_channel]}</span>
                <details className="fold"><summary>編集・パスワード再設定</summary>
                  <form action={updateMember} className="stack">
                    <input type="hidden" name="id" value={m.id} /><input type="hidden" name="back" value={back} /><input type="hidden" name="classroom_id" value={id} />
                    <div className="grid3">
                      <div className="field"><label>表示名</label><input type="text" name="display_name" defaultValue={m.display_name ?? ''} /></div>
                      <div className="field"><label>LINE ID</label><input type="text" name="line_id" defaultValue={m.line_id ?? ''} /></div>
                      <div className="field"><label>権限</label><select name="role" defaultValue={m.role}><option value="member">教室</option><option value="admin">本部</option></select></div>
                    </div>
                    <div className="field"><label>新しいパスワード（変更する場合のみ）</label><input type="text" name="password" minLength={8} autoComplete="off" /></div>
                    <div className="actions"><Submit>更新</Submit></div>
                  </form>
                </details>
              </span>
              <form action={deleteMember}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="back" value={back} /><Submit className="btn danger small" confirm={`${m.email} のアカウントを削除します。元に戻せません。よろしいですか？`}>削除</Submit></form>
            </li>
          ))}
        </ul>
        {!members?.length && <div className="notice warn">まだアカウントがありません。下のフォームから発行してください。</div>}
        <h3>アカウントを発行</h3>
        <form action={createMember} className="stack">
          <input type="hidden" name="classroom_id" value={id} />
          <div className="grid2">
            <div className="field"><label>メールアドレス（ログインID）</label><input type="email" name="email" required /></div>
            <div className="field"><label>初期パスワード（8文字以上）</label><input type="text" name="password" required minLength={8} autoComplete="off" /></div>
          </div>
          <div className="grid3">
            <div className="field"><label>担当者名</label><input type="text" name="display_name" /></div>
            <div className="field"><label>LINE ID（任意）</label><input type="text" name="line_id" /></div>
            <div className="field"><label>権限</label><select name="role"><option value="member">教室</option><option value="admin">本部</option></select></div>
          </div>
          <div><Submit className="btn accent">アカウントを発行</Submit></div>
        </form>
      </section>

      <section className="sheet reveal">
        <h2>契約・開催コース</h2>
        <p className="muted">この教室の「自教室の情報」と「全国の加盟教室」に表示されます。</p>
        <form action={saveClassroomCourses} className="stack">
          <input type="hidden" name="classroom_id" value={id} />
          <table className="data"><thead><tr><th>コース</th><th>状態</th></tr></thead><tbody>
            {(courses ?? []).map((co) => (
              <tr key={co.id}><td>{co.name}<span className="muted">　{co.target}</span></td>
                <td><select name={`course_${co.id}`} defaultValue={status.get(co.id) ?? ''} style={{ width: 'auto' }}><option value="">なし</option><option value="contracted">契約中</option><option value="running">開催中</option></select></td></tr>
            ))}
          </tbody></table>
          <div><Submit>コースを保存</Submit></div>
        </form>
        {!!lessons?.length && <p className="muted">教室が登録した授業：{lessons.map((l) => l.title).join('、')}</p>}
      </section>

      <section className="sheet reveal">
        <h2>契約書</h2>
        <ul className="rows">{(contracts ?? []).map((k) => <li key={k.id}><span className="when">{fmtDate(k.signed_on)}</span><span className="title">{k.title}<span className="sub">{k.expires_on ? `期限 ${fmtDate(k.expires_on)}` : ''}</span></span><span /></li>)}</ul>
        <p><Link className="btn ghost small" href={`/admin/contracts?classroom=${id}`}>契約書を登録・閲覧</Link></p>
      </section>

      <section className="sheet reveal">
        <h2>教室の基本情報</h2>
        <form action={saveClassroom} className="stack">
          <input type="hidden" name="id" value={id} />
          <div className="grid3">
            <div className="field"><label>教室名</label><input type="text" name="name" required defaultValue={c.name} /></div>
            <div className="field"><label>都道府県</label><input type="text" name="prefecture" defaultValue={c.prefecture ?? ''} /></div>
            <div className="field"><label>表示順</label><input type="number" name="sort" defaultValue={c.sort} /></div>
          </div>
          <div className="grid3">
            <div className="field"><label>地方</label><input type="text" name="region" defaultValue={c.region ?? ''} placeholder="例：関東" /></div>
            <div className="field"><label>郵便番号</label><input type="text" name="postal_code" defaultValue={c.postal_code ?? ''} /></div>
            <div className="field"><label>講師名</label><input type="text" name="teacher_name" defaultValue={c.teacher_name ?? ''} /></div>
          </div>
          <div className="field"><label>住所</label><input type="text" name="address" defaultValue={c.address ?? ''} /></div>
          <div className="grid2">
            <div className="field"><label>交通案内</label><input type="text" name="access" defaultValue={c.access ?? ''} /></div>
            <div className="field"><label>受付時間</label><input type="text" name="hours" defaultValue={c.hours ?? ''} /></div>
          </div>
          <div className="grid2">
            <div className="field"><label>地図URL</label><input type="url" name="map_url" defaultValue={c.map_url ?? ''} /></div>
            <div className="field"><label>公式サイトの教室ページURL</label><input type="url" name="detail_url" defaultValue={c.detail_url ?? ''} /></div>
          </div>
          <FormatChoice value={c.format} />
          <div className="grid3">
            <div className="field"><label>運営法人名</label><input type="text" name="operator_name" defaultValue={c.operator_name ?? ''} /></div>
            <div className="field"><label>電話</label><input type="tel" name="phone" defaultValue={c.phone ?? ''} /></div>
            <div className="field"><label>識別名（英数字）</label><input type="text" name="slug" defaultValue={c.slug ?? ''} /></div>
          </div>
          <div className="grid2">
            <div className="field"><label>Webサイト</label><input type="url" name="website" defaultValue={c.website ?? ''} /></div>
            <div className="field"><label>SNS</label><input type="text" name="sns" defaultValue={c.sns ?? ''} /></div>
          </div>
          <div className="field"><label>紹介文</label><textarea name="intro" defaultValue={c.intro ?? ''} style={{ minHeight: 80 }} /></div>
          <div className="field"><span>状態</span><div className="choices"><label><input type="radio" name="is_active" value="on" defaultChecked={c.is_active} /> 運営中</label><label><input type="radio" name="is_active" value="off" defaultChecked={!c.is_active} /> 休止（一覧に表示しない）</label></div></div>
          <div className="actions"><Submit>保存</Submit></div>
        </form>
        <form action={deleteClassroom} style={{ marginTop: 20 }}><input type="hidden" name="id" value={id} /><Submit className="btn danger small" confirm="教室と、その日程・授業・契約書の記録をすべて削除します。元に戻せません。よろしいですか？">この教室を削除</Submit></form>
      </section>
    </>
  );
}
