// 7. ロールモデル館：起業家の「子どもの頃のおはなし」絵本風カード（すべて架空のサンプル）
import { D } from '../data.js';
import { S, T, save, forTier, pick } from '../store.js';
import { icon } from '../art.js';
import { phead, talk, reward, t2 } from '../ui.js';
import { rb } from '../util.js';

export function render(el, sub) {
  const R = D.content.rolemodels.filter(forTier);
  if (sub) return book(el, R.find((r) => r.id === sub));
  el.innerHTML = `${phead('museum')}
  ${talk('think', t2('しゃちょうたちも むかしは こどもだった。どんな こどもだったのかな？', '{社長|しゃちょう}たちも{昔|むかし}は{子|こ}どもだった。どんな{子|こ}どもだったのかな？', '経営者が「何に気づき、どう動いたか」を読み解こう。'), true)}
  <div class="grid2">${R.map((r) => `<a class="kcard ${r.color} center" href="#/museum/${r.id}" style="margin:0;text-decoration:none;color:inherit">${icon(r.icon, { size: 64 })}<b style="display:block;line-height:1.4">${T(r.who)}</b>
    ${r.kind === 'senpai' ? `<span class="tag orange">${t2('せんぱい キッズ', '{先輩|せんぱい}キッズ')}</span>` : `<span class="tag">${t2('えほん', '{絵本|えほん}')}</span>`} ${S.storiesRead.includes(r.id) ? '<span class="tag mint">✓</span>' : ''}</a>`).join('')}</div>
  <p class="muted center">${t2('ここの おはなしは、かくうの じんぶつの サンプルです。', 'ここのおはなしは、{架空|かくう}の{人物|じんぶつ}のサンプルです。')}</p>`;
}

function book(el, r) {
  if (!r) { location.hash = '#/museum'; return; }
  const pages = [[t2('こどもの ころ', '{子|こ}どもの{頃|ころ}'), r.child], [t2('おおきな できごと', '{大|おお}きな{出来事|できごと}'), r.turn], [t2('どうしたか', 'どうしたか'), r.learn], [t2('ひとこと', 'ひとこと'), `「${pick(r.word)}」`]];
  let i = 0;
  const draw = async () => {
    el.innerHTML = `<a class="back" href="#/museum">← ${t2('ロールモデルかんに もどる', 'ロールモデル{館|かん}に{戻|もど}る')}</a>
    <article class="kcard ${r.color}" style="min-height:340px;display:flex;flex-direction:column">
      <div class="center">${icon(r.icon, { size: 90 })}</div><p class="muted center" style="margin:0">${T(r.who)}</p>
      ${r.permit ? `<p class="tag orange" style="white-space:normal;text-align:center">${rb(r.permit)}</p>` : ''}
      <h2 class="center">${pages[i][0]}</h2><p style="font-size:1.15em;flex:1">${T(pages[i][1])}</p>
      <div class="row between"><button class="kbtn sub small prev" ${i === 0 ? 'disabled' : ''}>← ${t2('まえ', '{前|まえ}')}</button><span>${i + 1} / ${pages.length}</span>
      ${i < pages.length - 1 ? `<button class="kbtn small nx">${T('common.next')} →</button>` : `<a class="kbtn small" href="#/museum">${t2('おしまい', 'おしまい')}</a>`}</div></article>`;
    el.querySelector('.prev').onclick = () => { i--; draw(); };
    el.querySelector('.nx')?.addEventListener('click', () => { i++; draw(); });
    if (i === pages.length - 1 && !S.storiesRead.includes(r.id)) { S.storiesRead.push(r.id); save(); await reward(10, 'ロールモデルの おはなしを よんだ'); }
  };
  draw();
}
