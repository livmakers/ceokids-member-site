// 1. 12ステップの山道（社会人基礎力 3つの力・12の能力要素）
import { D } from '../data.js';
import { S, T, save, totalStars } from '../store.js';
import { icon, stars } from '../art.js';
import { phead, talk, reward, t2, p2, back, val } from '../ui.js';
import { guard, cheer } from '../fx.js';
import { esc, fmt } from '../util.js';

const st = (id) => S.steps[id] || { stars: 0, records: [], comment: '' };
const colorOf = { orange: 'peach', sky: 'sky', mint: 'mint' };

export function render(el, sub) {
  if (sub) return detail(el, sub);
  const data = D.steps;
  let n = 0;
  el.innerHTML = `${phead('steps')}
  ${talk('cheer', t2(`いま ほしは ${totalStars()}こ／36こ。きのうの じぶんより 1ぽ ずつ！`, `{今|いま}、{星|ほし}は${totalStars()}{個|こ}／36{個|こ}。きのうの{自分|じぶん}より1{歩|ぽ}ずつ！`, `現在の星は${totalStars()}／36。実践の記録をメンターが確認すると星が増えます。`))}
  <div class="trail">
  ${data.groups.map((g) => `<section class="kcard ${colorOf[g.color]}"><h2>${T(g.name)}</h2>
    <ol class="klist" style="list-style:none">${data.steps.filter((s) => s.group === g.id).map((s) => { n++; const x = st(s.id); const pending = S.stepRequests.some((r) => r.kid === 'me' && r.step === s.id);
      return `<li><div class="ic" style="background:#fff;border-radius:50%;font-family:var(--hand);font-size:1.3em">${n}</div>
      <div class="tx"><b>${T(s.easy)}</b><small>${T(s.name)}</small>${stars(x.stars)} ${pending ? `<span class="tag egg">${t2('せんせい かくにんちゅう', '{先生|せんせい}{確認中|かくにんちゅう}')}</span>` : ''}${x.comment ? ` <span class="tag sky">✉ ${t2('せんせいの コメント', '{先生|せんせい}のコメント')}</span>` : ''}</div>
      <a class="kbtn small sub" href="#/steps/${s.id}">${t2('ひらく', '{開|ひら}く')}</a></li>`; }).join('')}</ol></section>`).join('')}
  </div>
  <section class="kcard egg center">${icon('mountain', { size: 90 })}<h2>${t2('ゴール', 'ゴール')}：${T(data.goal)}</h2><p>${t2('12の ちからを そだてて、グランプリの はたを めざそう！', '12の{力|ちから}を{育|そだ}てて、グランプリの{旗|はた}を{目指|めざ}そう！')}</p></section>`;
}

function detail(el, id) {
  const s = D.steps.steps.find((x) => x.id === id); if (!s) { location.hash = '#/steps'; return; }
  const x = st(id); const idx = D.steps.steps.indexOf(s) + 1;
  const pending = S.stepRequests.filter((r) => r.kid === 'me' && r.step === id);
  el.innerHTML = `${back('#/steps', t2('やまみちに もどる', '{山道|やまみち}に{戻|もど}る'))}
  <section class="kcard mint"><p class="muted" style="margin:0">STEP ${idx}・${T(D.steps.groups.find((g) => g.id === s.group).name)}</p>
    <h1>${T(s.easy)}</h1><p>${T(s.name)}</p><p>${stars(x.stars)} <small class="muted">${t2('せんせいが みとめると ほしが ふえるよ（さいだい3こ）', '{先生|せんせい}が{認|みと}めると{星|ほし}が{増|ふ}えるよ（{最大|さいだい}3{個|こ}）')}</small></p></section>
  <section class="kcard egg"><h2>${t2('やってみよう', 'やってみよう')}</h2><p>${T(s.try)}</p></section>
  <section class="kcard"><h2>${t2('「できた！」きろく', '「できた！」{記録|きろく}')}</h2>
    <label class="field"><span>${t2('なにが できた？', '{何|なに}ができた？')}</span><textarea class="kin" maxlength="140" placeholder="${p2('れい：じぶんから かたづけを した', '{例|れい}：{自分|じぶん}から{片付|かたづ}けをした')}"></textarea></label>
    <button class="kbtn wide rec">${T('common.done')}</button>
    <ul class="klist" style="margin-top:10px">${[...pending.map((r) => ({ ...r, p: 1 })), ...x.records].map((r) => `<li><div class="tx"><b>${esc(r.text)}</b><small>${fmt(r.t)} ${r.p ? t2('・せんせい かくにんちゅう', '・{先生|せんせい}{確認中|かくにんちゅう}') : t2('・みとめて もらえた！', '・{認|みと}めてもらえた！')}</small></div></li>`).join('') || `<li class="muted">${t2('まだ きろくは ないよ。さいしょの 1つを かいてみよう！', 'まだ{記録|きろく}はないよ。{最初|さいしょ}の1つを{書|か}いてみよう！')}</li>`}</ul></section>
  <section class="kcard sky"><h2>${t2('せんせいからの コメント', '{先生|せんせい}からのコメント')}</h2>${x.comment ? talk('happy', `${esc(x.comment)}<br><small class="muted">— ${esc(S.teacher)}</small>`, true) : `<p class="muted">${t2('きろくを かくと、せんせいが コメントを くれるよ。', '{記録|きろく}を{書|か}くと、{先生|せんせい}がコメントをくれるよ。')}</p>`}</section>
  <div class="finish"></div>`;
  el.querySelector('.rec').onclick = async () => {
    const v = val(el, 'textarea'); if (!v) return;
    if (!(await guard(v, '12ステップ'))) return;
    S.stepRequests.push({ id: 'sr' + Date.now(), kid: 'me', step: id, t: Date.now(), text: v }); save();
    await reward(10, `12ステップ STEP${idx} の きろく`);
    detail(el, id);
    el.querySelector('.finish').innerHTML = talk('happy', `${t2('きろく したよ！ せんせいに とどいたよ。', '{記録|きろく}したよ！{先生|せんせい}に{届|とど}いたよ。')}<br>${cheer()}`);
  };
}
