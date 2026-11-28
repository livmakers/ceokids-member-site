// 演出：効果音（Web Audioで生成・初期OFF）、紙吹雪、トースト、モーダル、安全チェックの案内
import { S, T, save, adult, medalOf, isStudy } from './store.js';
import { mascot } from './art.js';
import { detect } from './safety.js';
import { reduced, esc } from './util.js';

let ctx = null;
export function sound(kind = 'tap') {
  if (!S?.settings.sound) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { tap: [660], ok: [660, 880], coin: [988, 1319], badge: [523, 659, 784, 1047], soft: [440] }[kind] || [660];
    notes.forEach((f, i) => {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      const t = ctx.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.25);
    });
  } catch { /* 音が出せない環境では何もしない */ }
}

export function confetti() {
  if (reduced() || document.body.classList.contains('still') || adult()) return;
  const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
  const colors = ['#f28520', '#ffd54a', '#8fdcae', '#f5a3b4', '#7cc0f0', '#fff'];
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + 'vw';
    s.style.background = colors[i % colors.length];
    s.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
    s.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
    s.style.animationDelay = Math.random() * 0.5 + 's';
    box.appendChild(s);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 3200);
}

export function toast(html, ms = 2400) {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.innerHTML = html;
  document.body.appendChild(t); setTimeout(() => t.remove(), ms);
}

// モーダル（閉じるとPromiseが解決）
export function modal(html, { onOpen } = {}) {
  return new Promise((resolve) => {
    const prev = document.activeElement;
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = `<div class="box" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`;
    const close = (v) => { m.remove(); document.removeEventListener('keydown', key); prev?.focus?.(); resolve(v); };
    const key = (e) => { if (e.key === 'Escape') close(null); };
    m.addEventListener('click', (e) => { if (e.target === m) close(null); const b = e.target.closest('[data-close]'); if (b) close(b.dataset.close); });
    document.addEventListener('keydown', key);
    document.body.appendChild(m);
    const box = m.querySelector('.box'); (box.querySelector('[autofocus],button') || box).focus();
    onOpen?.(box, close);
  });
}

export function cheer() { return T(`cheer.${Math.floor(Math.random() * 4)}`); }

// 安全チェック。だめなら やさしく止めて、記録を本部の監視一覧に残す（送信はしない）。
export async function guard(texts, where) {
  const all = (Array.isArray(texts) ? texts : [texts]).filter(Boolean).join(' / ');
  const r = detect(all);
  if (r.ok) return true;
  S.blocked.unshift({ kid: 'me', t: Date.now(), where, text: all, cats: r.cats });
  save();
  const isAbuse = r.cats.includes('abuse');
  const onlyAbuse = r.cats.every((c) => c === 'abuse');
  sound('soft');
  await modal(`<div class="talk">${'<div class="m">' + mascot('surprise', { size: 84 }) + '</div>'}<div class="bub"><b>${T('safety.title')}</b></div></div>
    <p><b>${T('safety.lead')}</b></p>
    ${onlyAbuse ? '' : `<p>${T('safety.private')}</p>`}
    ${isAbuse ? `<p>${T('safety.kind')}</p>` : ''}
    <p class="kcard egg" style="box-shadow:none">${T('safety.talk')}</p>
    <button class="kbtn wide" data-close="fix">${T('safety.fix')}</button>`);
  return false;
}

// バッジ・合格のお祝い
export async function celebrate(got, D) {
  // 学習コース（小4以上）は演出なし：合格の通知だけ
  if (isStudy()) { got.filter((g) => g.kind === 'kyu').forEach((g) => toast(`検定合格：${T(medalOf(g.tier).name)} ${g.kyu}級`, 3200)); return; }
  for (const g of got) {
    confetti(); sound('badge');
    const title = g.kind === 'badge' ? T(g.b.name) : `CEOキッズ${(S.settings.mode === 'std' || adult()) ? '検定' : 'けんてい'} ${medalOf(g.tier)?.name ? T(medalOf(g.tier).name) : ''}${g.kyu}${(S.settings.mode === 'std' || adult()) ? '級' : 'きゅう'}`;
    await modal(`<div class="center">${mascot('cheer', { size: 120, wear: S.wearing, color: bodyColor(D) })}
      <h2>${g.kind === 'badge' ? T('badge.get') : ((S.settings.mode === 'std' || adult()) ? '合格おめでとう！' : 'ごうかく おめでとう！')}</h2>
      <p style="font-size:1.2em"><b>${title}</b></p>
      <button class="kbtn" data-close="ok">${(S.settings.mode === 'std' || adult()) ? 'やったね！' : 'やったね！'}</button></div>`);
  }
}
export const bodyColor = (D) => D.content.avatarColors.find((c) => c.id === S.profile.color)?.body;
export { esc };
