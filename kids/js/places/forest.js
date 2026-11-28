// 6. チャレンジの森：毎日・毎週入れ替わる遊び型ミッション
import { D } from '../data.js';
import { S, T, Tp, save, allMissions } from '../store.js';
import { icon } from '../art.js';
import { phead, talk, reward, t2, val, back, isStd } from '../ui.js';
import { guard, cheer, sound, toast } from '../fx.js';
import { esc, dayKey, weekKey, pickN, rb, clamp } from '../util.js';

export function todays() {
  const daily = allMissions().filter((m) => m.freq !== 'weekly');
  const weekly = allMissions().filter((m) => m.freq === 'weekly');
  return { today: pickN(daily, 3, 'd' + dayKey()), week: pickN(weekly.length ? weekly : daily, 1, 'w' + weekKey())[0] };
}
const doneToday = (id) => S.missionsDone.some((d) => d.id === id && dayKey(new Date(d.t)) === dayKey());
const doneEver = (id) => S.missionsDone.some((d) => d.id === id);

function row(m, tag = '') {
  const mark = doneToday(m.id) ? `<span class="tag mint">${t2('クリア！', 'クリア！')}</span>` : doneEver(m.id) ? `<span class="tag">${t2('また できるよ', 'もう一度できるよ')}</span>` : '';
  return `<li><div class="ic bg-${doneToday(m.id) ? 'mint' : 'cream'}">${icon(m.icon || 'star', { size: 42 })}</div>
  <div class="tx"><b>${T(m.title)}</b><small>${T(m.lead)}</small><div>${tag}${mark} <span class="tag egg">+${m.coins} ${T('home.coins')}</span></div></div>
  <a class="kbtn small" href="#/forest/${m.id}" aria-label="${esc(Tp(m.title))} を あそぶ">${t2('あそぶ', '{挑戦|ちょうせん}する', '取り組む')}</a></li>`;
}

export function render(el, sub) {
  if (sub) return play(el, sub);
  const { today, week } = todays();
  const rest = allMissions().filter((m) => !today.includes(m) && m !== week);
  el.innerHTML = `${phead('forest')}
  ${talk('cheer', t2('きょうの ミッションは まいにち かわるよ。どれから あそぶ？', '{今日|きょう}のミッションは{毎日|まいにち}{変|か}わるよ。どれから{挑戦|ちょうせん}する？', 'ケースは毎日入れ替わります。気になるものから取り組みましょう。'))}
  <section class="kcard mint"><h2>${t2('きょうの 3つ', '{今日|きょう}の3つ')}</h2><ul class="klist">${today.map((m) => row(m, `<span class="tag orange">${t2('きょう', '{今日|きょう}')}</span> `)).join('')}</ul></section>
  ${week ? `<section class="kcard egg"><h2>${t2('こんしゅうの スペシャル', '{今週|こんしゅう}のスペシャル')}</h2><ul class="klist">${row(week, `<span class="tag peach">${t2('こんしゅう', '{今週|こんしゅう}')}</span> `)}</ul></section>` : ''}
  <section class="kcard"><h2>${t2('ぜんぶの ミッション', 'すべてのミッション')}（${allMissions().length}）</h2><ul class="klist">${rest.map((m) => row(m)).join('')}</ul></section>`;
}

async function complete(el, m, data) {
  const first = !doneToday(m.id);
  S.missionsDone.push({ id: m.id, t: Date.now() });
  S.missionData[m.id] = { ...(data || {}), t: Date.now() };
  save();
  await reward(first ? m.coins : 0, Tp(m.title));
  const box = el.querySelector('.finish');
  if (box) box.innerHTML = `${talk('happy', `${t2('ミッション クリア！', 'ミッションクリア！', '完了しました。')} ${first ? '' : t2('（きょうの コインは もう もらったよ）', '（{今日|きょう}のコインは{受|う}け{取|と}り{済|ず}み）')}<br>${cheer()}`)}
    <div class="row"><a class="kbtn" href="#/forest">${t2('もりに もどる', '{森|もり}に{戻|もど}る')}</a><a class="kbtn sub" href="#/home">${T('common.back')}</a></div>`;
  box?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function play(el, id) {
  const m = allMissions().find((x) => x.id === id);
  if (!m) { location.hash = '#/forest'; return; }
  el.innerHTML = `${back('#/forest', t2('もりに もどる', '{森|もり}に{戻|もど}る'))}
  <header class="phead"><div class="ic bg-mint">${icon(m.icon || 'star', { size: 60 })}</div><div><h1>${T(m.title)}</h1><p>${T(m.lead)}</p></div></header>
  <div class="game"></div><div class="finish"></div>`;
  const g = el.querySelector('.game');
  (TYPES[m.type] || TYPES.text)(g, m, (data) => complete(el, m, data));
}

const TYPES = {
  quiz(g, m, done) {
    let i = 0, right = 0; const graded = m.questions.some((q) => q.answer !== null && q.answer !== undefined);
    const show = () => {
      const q = m.questions[i];
      g.innerHTML = `<div class="kcard"><p class="muted">${i + 1} / ${m.questions.length}</p><h2>${rb(q.q)}</h2>
        <div class="opts">${q.choices.map((c, k) => `<button class="opt" data-k="${k}">${rb(c)}</button>`).join('')}</div><div class="why"></div></div>`;
      g.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
        if (g.querySelector('.opt[disabled]')) return;
        const k = +b.dataset.k; const ans = q.answer;
        g.querySelectorAll('.opt').forEach((x) => { x.disabled = true; });
        let head;
        if (ans === null || ans === undefined) { b.classList.add('pick'); head = t2('すてきな えらびかた！', 'すてきな{選|えら}び{方|かた}！'); sound('ok'); }
        else if (k === ans) { b.classList.add('ok'); right++; head = t2('せいかい！', '{正解|せいかい}！'); sound('ok'); }
        else { b.classList.add('ng'); g.querySelector(`.opt[data-k="${ans}"]`).classList.add('ok'); head = cheer(); sound('soft'); }
        g.querySelector('.why').innerHTML = `${talk(k === ans || ans == null ? 'happy' : 'cheer', `<b>${head}</b><br>${rb(q.why)}`, true)}
          <button class="kbtn wide nx">${i + 1 < m.questions.length ? T('common.next') : t2('おわり！', 'おわり！')}</button>`;
        g.querySelector('.nx').focus();
        g.querySelector('.nx').addEventListener('click', () => { i++; if (i < m.questions.length) show(); else { g.innerHTML = `<div class="kcard egg center"><h2>${graded ? t2(`${m.questions.length}もん中 ${right}もん せいかい！`, `${m.questions.length}{問|もん}{中|ちゅう} ${right}{問|もん}{正解|せいかい}！`) : t2('ぜんぶ こたえたね！', 'すべて{答|こた}えたね！')}</h2><p>${t2('まちがえた もんだいは、つぎに ひかる もんだい。', 'まちがえた{問題|もんだい}は、{次|つぎ}に{光|ひか}る{問題|もんだい}。')}</p></div>`; done({ right }); } });
      }));
    };
    show();
  },

  estimate(g, m, done) {
    g.innerHTML = `<div class="kcard"><h2>${rb(m.item)}</h2>
      <label class="field"><span>${t2('ねだんは いくら？', '{値段|ねだん}はいくら？')} <b class="pv">100</b>${t2('えん', '{円|えん}')}</span><input class="kin" type="range" min="10" max="${m.max}" step="10" value="100" data-k="p"></label>
      <label class="field"><span>${t2('ざいりょうの お金（げんか）は？', '{材料|ざいりょう}のお{金|かね}（{原価|げんか}）は？')} <b class="cv">50</b>${t2('えん', '{円|えん}')}</span><input class="kin" type="range" min="0" max="${m.max}" step="10" value="50" data-k="c"></label>
      <p>${t2('きみの よそうの りえき', 'きみの{予想|よそう}の{利益|りえき}')}：<b class="gv">50</b>${t2('えん', '{円|えん}')}</p>
      <button class="kbtn wide go">${t2('こたえあわせ', '{答|こた}え{合|あ}わせ')}</button></div><div class="res"></div>`;
    const p = g.querySelector('[data-k=p]'), c = g.querySelector('[data-k=c]');
    const upd = () => { g.querySelector('.pv').textContent = p.value; g.querySelector('.cv').textContent = c.value; g.querySelector('.gv').textContent = p.value - c.value; };
    p.oninput = c.oninput = upd;
    g.querySelector('.go').onclick = () => {
      const profit = m.price - m.cost; const near = Math.abs(p.value - m.price) <= m.price * 0.2;
      const bar = (v, color, label) => `<div style="margin:6px 0"><small>${label}：${v}${t2('えん', '{円|えん}')}</small><div style="height:22px;border-radius:99px;background:${color};width:${clamp(v / m.max * 100, 4, 100)}%"></div></div>`;
      g.querySelector('.res').innerHTML = `<div class="kcard sky">${talk(near ? 'surprise' : 'think', near ? t2('すごい！ ちかい！', 'すごい！{近|ちか}い！') : t2('おしい！ でも よそう することが だいじ！', 'おしい！でも{予想|よそう}することが{大切|たいせつ}！'), true)}
        ${bar(m.price, '#f28520', t2('れいの ねだん', '{例|れい}の{値段|ねだん}'))}${bar(m.cost, '#7cc0f0', t2('れいの げんか', '{例|れい}の{原価|げんか}'))}${bar(profit, '#3fae7a', t2('のこり（ここから ひようを はらう）', '{残|のこ}り（ここから{費用|ひよう}を{払|はら}う）'))}
        <p>${rb(m.explain)}</p></div>`;
      g.querySelector('.go').disabled = true; done({ guess: +p.value, cost: +c.value });
    };
  },

  checklist(g, m, done) {
    g.innerHTML = `<div class="kcard"><div class="choice" style="flex-direction:column">${m.items.map((it, k) => `<button aria-pressed="false" data-k="${k}" style="text-align:left;border-radius:18px">☐ ${rb(it)}</button>`).join('')}</div>
      <p class="muted">${rb(m.after)}</p><button class="kbtn wide go" disabled>${T('common.done')}</button></div>`;
    const sel = new Set();
    g.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => { const k = +b.dataset.k; sel.has(k) ? sel.delete(k) : sel.add(k); b.setAttribute('aria-pressed', sel.has(k)); b.innerHTML = (sel.has(k) ? '☑ ' : '☐ ') + rb(m.items[k]); g.querySelector('.go').disabled = !sel.size; sound('tap'); });
    g.querySelector('.go').onclick = () => { g.querySelector('.go').disabled = true; done({ found: [...sel] }); };
  },

  list(g, m, done) {
    g.innerHTML = `<div class="kcard">${m.prompts.map((p, k) => `<label class="field"><span>${k + 1}. ${rb(p)}</span><input class="kin" data-k="${k}" maxlength="60"></label>`).join('')}
      <button class="kbtn wide go">${T('common.done')}</button></div>`;
    g.querySelector('.go').onclick = async () => {
      const vals = [...g.querySelectorAll('[data-k]')].map((i) => i.value.trim()).filter(Boolean);
      if (!vals.length) { toast(t2('1つ かけたら OK だよ', '1つ{書|か}けたらOKだよ')); return; }
      if (!(await guard(vals, 'こまりごとハンター'))) return;
      g.querySelector('.go').disabled = true;
      sessionStorage.setItem('kids.prefill', JSON.stringify({ who: vals[0] }));
      g.insertAdjacentHTML('beforeend', `<div class="kcard egg"><p>${rb(m.after)}</p><a class="kbtn mint" href="#/field/new">${t2('たねばたけに うえる', 'たね{畑|ばたけ}に{植|う}える')}</a></div>`);
      done({ items: vals });
    };
  },

  roulette(g, m, done) {
    g.innerHTML = `<div class="kcard center"><div class="grid2">
      <div><b>${t2('こまりごと', '{困|こま}りごと')}</b><div class="wheel wa" style="margin:8px auto">${icon('wheel', { size: 110 })}</div><p class="ra tag peach">？</p></div>
      <div><b>${t2('とくいな こと', '{得意|とくい}なこと')}</b><div class="wheel wb" style="margin:8px auto">${icon('wheel', { size: 110 })}</div><p class="rb tag sky">？</p></div></div>
      <button class="kbtn spin">${t2('ルーレットを まわす', 'ルーレットを{回|まわ}す')}</button></div>
      <div class="idea" hidden><div class="kcard"><label class="field"><span class="q"></span><textarea class="kin" maxlength="120"></textarea></label><button class="kbtn wide go">${T('common.done')}</button></div></div>`;
    let a, b, rot = 0;
    g.querySelector('.spin').onclick = () => {
      a = m.a[Math.floor(Math.random() * m.a.length)]; b = m.b[Math.floor(Math.random() * m.b.length)]; rot += 720 + Math.random() * 360;
      g.querySelectorAll('.wheel').forEach((w, k) => { w.style.transition = 'transform 1.2s cubic-bezier(.2,.8,.2,1)'; w.style.transform = `rotate(${rot + k * 77}deg)`; });
      sound('tap');
      setTimeout(() => { g.querySelector('.ra').innerHTML = rb(a); g.querySelector('.rb').innerHTML = rb(b); g.querySelector('.idea').hidden = false; g.querySelector('.q').innerHTML = `「${rb(a)}」× 「${rb(b)}」${t2('で、どんな アイデアが できる？', 'で、どんなアイデアができる？')}`; sound('ok'); }, document.body.classList.contains('still') ? 0 : 1250);
    };
    g.querySelector('.go').onclick = async () => {
      const v = val(g, 'textarea'); if (!v) { toast(t2('ひとことでも OK！', 'ひとことでもOK！')); return; }
      if (!(await guard(v, 'アイデアルーレット'))) return;
      g.querySelector('.go').disabled = true;
      sessionStorage.setItem('kids.prefill', JSON.stringify({ who: a, how: v }));
      g.insertAdjacentHTML('beforeend', `<div class="kcard egg"><a class="kbtn mint" href="#/field/new">${t2('この アイデアを たねばたけに うえる', 'このアイデアをたね{畑|ばたけ}に{植|う}える')}</a></div>`);
      done({ a, b, idea: v });
    };
  },

  naming(g, m, done) {
    g.innerHTML = `<div class="kcard egg"><b>${t2('しょうひん', '{商品|しょうひん}')}：</b>${rb(m.product)}<p class="muted">${t2('ヒント', 'ヒント')}：${rb(m.hint)}</p></div>
      <div class="kcard">${[1, 2, 3].map((n) => `<label class="field"><span>${t2('あん', '{案|あん}')}${n}</span><input class="kin" maxlength="30"></label>`).join('')}
      <button class="kbtn wide go">${t2('せんせいに だす', '{先生|せんせい}に{提出|ていしゅつ}する')}</button></div>`;
    g.querySelector('.go').onclick = async () => {
      const vals = [...g.querySelectorAll('input')].map((i) => i.value.trim()).filter(Boolean);
      if (vals.length < 1) { toast(t2('1つ いじょう かいてね', '1つ{以上|いじょう}{書|か}いてね')); return; }
      if (!(await guard(vals, 'ネーミング道場'))) return;
      S.messages.push({ id: 'ms' + Date.now(), kid: 'me', from: 'kid', t: Date.now(), text: `【ネーミングどうじょう】${vals.join('／')}` }); save();
      g.querySelector('.go').disabled = true;
      g.insertAdjacentHTML('beforeend', talk('happy', t2('せんせいポストに とどけたよ！ へんじを まってね。', '{先生|せんせい}ポストに{届|とど}けたよ！{返事|へんじ}を{待|ま}ってね。'), true));
      done({ names: vals });
    };
  },

  story(g, m, done) {
    const path = [];
    const show = (nid) => {
      const n = m.nodes[nid];
      if (n.end) {
        g.innerHTML = `<div class="kcard sky">${talk('think', rb(n.text))}
          <p class="muted">${t2('きみが えらんだ みち', 'きみが{選|えら}んだ{道|みち}')}：${path.map((p) => rb(p)).join(' → ')}</p>
          <label class="field"><span>${t2('どうして そう えらんだ？（かかなくても OK）', 'どうしてそう{選|えら}んだ？（{書|か}かなくてもOK）')}</span><textarea class="kin" maxlength="160"></textarea></label>
          <div class="row"><button class="kbtn go">${T('common.done')}</button><button class="kbtn sub again">${t2('ちがう みちも ためす', '{違|ちが}う{道|みち}も{試|ため}す')}</button></div></div>`;
        g.querySelector('.again').onclick = () => { path.length = 0; show(m.start); };
        g.querySelector('.go').onclick = async () => { const v = val(g, 'textarea'); if (v && !(await guard(v, 'もしも社長だったら'))) return; g.querySelector('.go').disabled = true; done({ path, why: v }); };
        return;
      }
      g.innerHTML = `<div class="kcard">${talk('normal', rb(n.text))}${n.choices.map((c, k) => `<button class="opt" data-k="${k}">${rb(c.label)}</button>`).join('')}</div>`;
      g.querySelectorAll('.opt').forEach((b) => b.onclick = () => { const c = n.choices[+b.dataset.k]; path.push(c.label); sound('tap'); show(c.to); });
    };
    show(m.start);
  },

  text(g, m, done) {
    g.innerHTML = `<div class="kcard"><label class="field"><span>${rb(m.prompt || '')}</span><textarea class="kin" maxlength="200"></textarea></label>
      ${m.hints ? `<p class="muted">${t2('ヒント（さわると いれられるよ）', 'ヒント（タップで{入|い}れられるよ）')}</p><div class="choice">${m.hints.map((h) => `<button class="pill">${rb(h)}</button>`).join('')}</div>` : ''}
      <p></p><button class="kbtn wide go">${T('common.done')}</button></div>`;
    g.querySelectorAll('.pill').forEach((b) => b.onclick = () => { const ta = g.querySelector('textarea'); ta.value += (ta.value ? '、' : '') + b.textContent; ta.focus(); });
    g.querySelector('.go').onclick = async () => { const v = val(g, 'textarea'); if (!v) { toast(t2('ひとことでも OK！', 'ひとことでもOK！')); return; } if (!(await guard(v, 'チャレンジ'))) return; g.querySelector('.go').disabled = true; done({ text: v }); };
  },

  money(g, m, done) {
    const amt = Object.fromEntries(m.jars.map((j) => [j.id, 25]));
    const draw = () => {
      const left = 100 - Object.values(amt).reduce((a, b) => a + b, 0);
      g.innerHTML = `<div class="kcard"><p>${t2('のこり', '{残|のこ}り')}：<b>${left}</b> ${T('home.coins')}</p><div class="grid2">${m.jars.map((j) => `<div class="kcard cream center" style="box-shadow:none;margin:0">${icon('jar', { size: 56 })}<b style="display:block">${rb(j.label)}</b><p style="font-size:1.4em;margin:0" aria-live="polite">${amt[j.id]}</p>
        <div class="row" style="justify-content:center"><button class="kbtn sub small" data-j="${j.id}" data-d="-10" aria-label="${j.label} を 10 へらす">−10</button><button class="kbtn small" data-j="${j.id}" data-d="10" aria-label="${j.label} を 10 ふやす" ${left < 10 ? 'disabled' : ''}>＋10</button></div></div>`).join('')}</div>
        <p></p><button class="kbtn wide go" ${left ? 'disabled' : ''}>${left ? t2('ぜんぶ わけてね', 'すべて{分|わ}けてね') : t2('これで けってい', 'これで{決定|けってい}')}</button></div><div class="res"></div>`;
      g.querySelectorAll('[data-j]').forEach((b) => b.onclick = () => { const j = b.dataset.j, d = +b.dataset.d; amt[j] = clamp(amt[j] + d, 0, 100); sound('tap'); draw(); });
      g.querySelector('.go').onclick = () => {
        const top = m.jars.reduce((a, j) => amt[j.id] > amt[a.id] ? j : a, m.jars[0]);
        g.querySelector('.res').innerHTML = `<div class="kcard sky">${talk('happy', `${t2('いちばん おおいのは', '{一番|いちばん}{多|おお}いのは')}「${rb(top.label)}」！`, true)}<ul>${m.jars.filter((j) => amt[j.id]).map((j) => `<li><b>${rb(j.label)} ${amt[j.id]}</b>：${rb(j.say)}</li>`).join('')}</ul><p>${t2('どの わけかたも まちがいじゃ ないよ。なにを たいせつに したいかで かわるんだ。', 'どの{分|わ}け{方|かた}も{間違|まちが}いじゃないよ。{何|なに}を{大切|たいせつ}にしたいかで{変|か}わるんだ。')}</p></div>`;
        g.querySelectorAll('button').forEach((x) => { x.disabled = true; }); done({ ...amt });
      };
    };
    draw();
  },

  mood(g, m, done) {
    g.innerHTML = `<div class="kcard"><div class="choice">${m.moods.map((x) => `<button aria-pressed="false">${rb(x)}</button>`).join('')}</div>
      <label class="field" style="margin-top:14px"><span>${rb(m.prompt)}</span><textarea class="kin" maxlength="160"></textarea></label><button class="kbtn wide go" disabled>${T('common.done')}</button></div><div class="res"></div>`;
    let pick = null;
    g.querySelectorAll('.choice button').forEach((b) => b.onclick = () => { g.querySelectorAll('.choice button').forEach((x) => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); pick = b.textContent; g.querySelector('.go').disabled = false; sound('tap'); });
    g.querySelector('.go').onclick = async () => {
      const v = val(g, 'textarea'); if (v && !(await guard(v, 'EQ今日のこころ'))) return;
      const low = /かなしい|もやもや|つかれた|落ち込|疲れ|不安/.test(pick);
      g.querySelector('.res').innerHTML = `<div class="kcard ${low ? 'peach' : 'mint'}">${talk(low ? 'normal' : 'happy', low ? t2('おしえて くれて ありがとう。そんな ひも あるよね。こまった ときは せんせいや おうちの ひとに はなしても いいんだよ。', '{教|おし}えてくれてありがとう。そんな{日|ひ}もあるよね。{困|こま}ったときは{先生|せんせい}やおうちの{人|ひと}に{話|はな}してもいいんだよ。') : t2('いい きもちを おぼえて おこう！ きょうも いい ひに なりそう。', 'いい{気持|きも}ちを{覚|おぼ}えておこう！{今日|きょう}もいい{日|ひ}になりそう。'))}
        ${low ? `<a class="kbtn sub" href="#/post">${t2('せんせいポストへ', '{先生|せんせい}ポストへ')}</a>` : ''}</div>`;
      g.querySelector('.go').disabled = true; done({ mood: pick, text: v });
    };
  },
};
