// 学習コース（小4以上）の共通部品
import { D } from '../data.js';
import { S, Tp, tier, units, unitPassed, medalOf } from '../store.js';

// 言葉づかい：小4〜小6はです・ます調、中学生以上はである調（講義・ビジネス調）
export const J = (junior, adult) => (tier() === 'junior' ? junior : adult);
export const pct = (v) => `${Math.round((v || 0) * 100)}%`;
export const PASS = () => D.study?.passRate ?? 0.8;
export const md = (t = tier()) => medalOf(t);
export const mName = (t = tier()) => Tp(md(t).name);
export const val = (el, sel) => (el.querySelector(sel)?.value || '').trim();
export const bar = (v, color = 'var(--orange)') => `<div class="sbar"><i style="width:${Math.min(100, Math.round(v * 100))}%;background:${color}"></i></div>`;
export const medal = (t, size = 36) => `<span aria-hidden="true" class="smedal" style="width:${size}px;height:${size}px;font-size:${size / 2.6}px;background:radial-gradient(circle at 35% 30%,#fff 0 12%,${md(t).color} 60%);border-color:${md(t).color}">★</span>`;
export const card = (inner, cls = '') => `<section class="kcard ${cls}">${inner}</section>`;
export const h = (title, lead = '') => `<header class="shead"><h1>${title}</h1>${lead ? `<p>${lead}</p>` : ''}</header>`;
export const DAY = 864e5;

// 学習コースで作った記録だけを出す（年長〜小3のころの記録は島コース側に残す）
export const sr = (arr) => arr.filter((x) => x.kid === 'me' && x.tier && x.tier !== 'kids');
export const myTasks = (unitId) => S.study.tasks.filter((k) => k.kid === 'me' && (!unitId || k.unit === unitId)).sort((a, b) => b.t - a.t);
export const nextUnit = () => units().find((u) => !unitPassed(u.id)) || null;
export const mastery = () => { const us = units(); const n = us.filter((u) => unitPassed(u.id)).length; return { n, total: us.length, rate: us.length ? n / us.length : 0 }; };
export const TASK_STATUS = { submitted: ['提出済み・講師の確認待ち', 'sky'], checked: ['講師が確認しました', 'mint'], returned: ['講師から再提出の依頼', 'peach'] };
export const abilityName = (id) => D.study.abilities.find((a) => a.id === id)?.name || id;
// 学習ワールド名：小4〜小6はひらがな（じぶん・なかま）、中学生以上は漢字表記
const WORLD_ADULT = { jibun: '自分', nakama: '仲間' };
export const worldName = (id) => (tier() !== 'junior' && WORLD_ADULT[id]) || D.study.worlds[id] || id;
export const stepsOf = (id) => (S.study.steps[id] ||= {});

// 決まった順番で選択肢を並べ替える（毎回同じ並び・正解の位置が偏らない）
export function order(q) {
  const idx = q.choices.map((_, i) => i); let s = [...q.q].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  for (let i = idx.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) >>> 0; const j = s % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx;
}

// 想起練習：合格の1日後・1週間後・1カ月後に復習（仕様書6章）
export function reviewsDue() {
  const now = Date.now(); const days = D.study.reviewDays || [1, 7, 30];
  return units().flatMap((u) => {
    const r = S.study.tests[u.id]; if (!r?.passT) return [];
    const d = days.find((x) => !(r.reviews || []).includes(x) && now >= r.passT + x * DAY);
    return d ? [{ u, d }] : [];
  });
}
export const reviewLabel = (d) => (d === 1 ? '1日後の復習' : d === 7 ? '1週間後の復習' : '1カ月後の復習');

// 成長指標（KGI）：12能力×5段階。本人・講師・保護者の記録を、過去の自分と比べる
export const kgiLatest = (who) => { const a = (S.kgi?.[who] || []).filter((x) => x.tier !== 'kids'); return a[a.length - 1] || null; };
export const kgiFirst = (who) => (S.kgi?.[who] || []).filter((x) => x.tier !== 'kids')[0] || null;
