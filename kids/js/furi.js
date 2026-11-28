// 年代に合わせた自動ふりがな（学年別漢字配当表にもとづく）
// 年長〜小3：小4以上で習う漢字にふりがな／小4〜小6：小5以上で習う漢字と配当表外の漢字にふりがな
// 中学生以上はふりがなを付けない（文言は常用漢字の範囲で書く）。読みは data/furi.json の辞書を使う。
import { D } from './data.js';
import { S } from './store.js';

const LIMIT = { kids: 3, junior: 4 };
const RUN = /[一-鿿々〆ヶ]+/g;
const SKIP = 'ruby,rt,script,style,textarea,option,select,title,code,.demo-bar,.tier-switch,[data-nofuri]';
let grade = null;
const gradeOf = (c) => {
  if (!grade) { grade = {}; for (const [g, s] of Object.entries(D.furi?.grades || {})) for (const ch of s) grade[ch] = +g; }
  return grade[c] || 99;
};
const needs = (run, lim) => [...run].some((c) => !'々〆ヶ'.includes(c) && gradeOf(c) > lim);

function rubyFor(text, lim) {
  const W = D.furi.words; let last = 0, hit = false; const frag = document.createDocumentFragment();
  text.replace(RUN, (run, i) => {
    if (!needs(run, lim)) return run;
    const rd = W[run + (text[i + run.length] || '')] || W[run];
    if (!rd) return run;
    frag.append(text.slice(last, i));
    const r = document.createElement('ruby'); r.className = 'af'; r.append(run);
    const rt = document.createElement('rt'); rt.textContent = rd; r.append(rt); frag.append(r);
    last = i + run.length; hit = true; return run;
  });
  if (!hit) return null;
  frag.append(text.slice(last)); return frag;
}
// ふりがなを付けられない所（選択肢・入力欄の例文）は、ひらがなに置きかえる
const kana = (text, lim) => text.replace(RUN, (run, i) => (needs(run, lim) && (D.furi.words[run + (text[i + run.length] || '')] || D.furi.words[run])) || run);
export function furiTree(root) {
  const lim = LIMIT[S?.settings.tier]; if (!lim || !D.furi || !root) return;
  if (root.nodeType === 3) { root = root.parentNode; if (!root) return; }
  if (root.nodeType !== 1) return;
  if (!root.closest('.demo-bar,.tier-switch,[data-nofuri]')) {
    const opts = root.matches('option') ? [root] : [...root.querySelectorAll('option')];
    opts.forEach((o) => { if (!o.closest('.demo-bar,.tier-switch,[data-nofuri]')) { const k = kana(o.textContent, lim); if (k !== o.textContent) o.textContent = k; } });
    [root, ...root.querySelectorAll('[placeholder]')].forEach((e) => { const ph = e.getAttribute?.('placeholder'); if (ph) { const k = kana(ph, lim); if (k !== ph) e.setAttribute('placeholder', k); } });
  }
  if (root.closest(SKIP)) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement.closest(SKIP) ? 2 : 1) });
  const list = []; let n; while ((n = w.nextNode())) if (/[一-鿿]/.test(n.textContent)) list.push(n);
  for (const t of list) { const f = rubyFor(t.textContent, lim); if (f) t.replaceWith(f); }
}
// 画面が書きかわるたびに自動で付ける
export function watchFuri(root = document.body) {
  furiTree(root);
  new MutationObserver((ms) => { for (const m of ms) for (const a of m.addedNodes) if (!(a.nodeType === 1 && a.matches('ruby.af'))) furiTree(a); })
    .observe(root, { childList: true, subtree: true, characterData: false });
}
