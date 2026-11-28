// 挿絵（すべてオリジナルのインラインSVG）。
// マスコット「メブ」：芽が出たたまご形の島の住人。ちょうネクタイは未来の社長のしるし。
import { D } from './data.js';

const INK = '#5a3d2b';

export function mascot(expr = 'normal', { size = 120, color, wear = {}, label = 'マスコットのメブ' } = {}) {
  const body = color || '#fff6e0';
  const eyes = {
    normal: `<g class="blink"><ellipse cx="46" cy="72" rx="4.6" ry="6" fill="${INK}"/><ellipse cx="74" cy="72" rx="4.6" ry="6" fill="${INK}"/><circle cx="47.6" cy="69.6" r="1.6" fill="#fff"/><circle cx="75.6" cy="69.6" r="1.6" fill="#fff"/></g>`,
    happy: `<path d="M39.5 74 Q46 65 52.5 74" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path d="M67.5 74 Q74 65 80.5 74" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`,
    think: `<g class="blink"><ellipse cx="48" cy="69" rx="4" ry="5.4" fill="${INK}"/><ellipse cx="76" cy="69" rx="4" ry="5.4" fill="${INK}"/></g><path d="M40 60 Q46 57 52 60" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M69 58 Q75 55 81 59" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/><text x="98" y="40" font-size="22" font-weight="700" fill="#f28520" font-family="sans-serif">?</text>`,
    cheer: `<path d="M40 70 L50 74 L40 78" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 70 L70 74 L80 78" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M104 40 l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffd54a" stroke="#e0a800" stroke-width="1.5"/>`,
    surprise: `<circle cx="46" cy="71" r="7.5" fill="#fff" stroke="${INK}" stroke-width="2.4"/><circle cx="74" cy="71" r="7.5" fill="#fff" stroke="${INK}" stroke-width="2.4"/><circle cx="46" cy="72" r="3.6" fill="${INK}"/><circle cx="74" cy="72" r="3.6" fill="${INK}"/><path d="M100 30 l-4 12 M108 38 l-9 8 M110 50 l-11 2" stroke="#f28520" stroke-width="3" stroke-linecap="round"/>`,
  }[expr] || '';
  const mouth = {
    normal: `<path d="M53 87 Q60 93 67 87" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    happy: `<path d="M51 85 Q60 99 69 85 Z" fill="#e8706a" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`,
    think: `<path d="M55 90 Q62 88 66 91" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    cheer: `<path d="M50 84 Q60 102 70 84 Z" fill="#e8706a" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`,
    surprise: `<ellipse cx="60" cy="91" rx="5.5" ry="6.5" fill="#e8706a" stroke="${INK}" stroke-width="2.6"/>`,
  }[expr] || '';
  const armL = `<ellipse cx="22" cy="94" rx="7" ry="11" transform="rotate(22 22 94)" fill="${body}" stroke="${INK}" stroke-width="3"/>`;
  const armR = expr === 'cheer'
    ? `<ellipse cx="100" cy="66" rx="7" ry="11" transform="rotate(-35 100 66)" fill="${body}" stroke="${INK}" stroke-width="3"/>`
    : expr === 'think'
      ? `<ellipse cx="80" cy="100" rx="7" ry="10" transform="rotate(-60 80 100)" fill="${body}" stroke="${INK}" stroke-width="3"/>`
      : `<ellipse cx="98" cy="94" rx="7" ry="11" transform="rotate(-22 98 94)" fill="${body}" stroke="${INK}" stroke-width="3"/>`;
  const tieColor = wear.tie ? '#3fae7a' : '#f28520';
  const cape = wear.cape ? `<path d="M30 70 Q14 110 22 128 L98 128 Q106 110 90 70 Z" fill="#8cc8f2" stroke="${INK}" stroke-width="2.5"/>` : '';
  const hat = wear.hat ? `<g transform="translate(34 40) rotate(-20)"><ellipse cx="0" cy="0" rx="17" ry="4.5" fill="#3a2c25"/><rect x="-10" y="-21" width="20" height="21" rx="3" fill="#3a2c25"/><rect x="-10" y="-7" width="20" height="4" fill="#f28520"/></g>` : '';
  const glasses = wear.glasses ? `<g fill="rgba(255,255,255,.25)" stroke="${INK}" stroke-width="2.4"><circle cx="46" cy="72" r="10"/><circle cx="74" cy="72" r="10"/><path d="M56 71 Q60 68 64 71" fill="none"/></g>` : '';
  return `<svg viewBox="0 0 120 132" width="${size}" height="${size * 1.1}" role="img" aria-label="${label}" class="mascot">
  ${cape}
  <ellipse cx="44" cy="124" rx="11" ry="5.5" fill="#f2a65a" stroke="${INK}" stroke-width="2.5"/><ellipse cx="76" cy="124" rx="11" ry="5.5" fill="#f2a65a" stroke="${INK}" stroke-width="2.5"/>
  ${armL}${armR}
  <path d="M60 30 C92 30 102 70 100 92 C98 116 80 126 60 126 C40 126 22 116 20 92 C18 70 28 30 60 30 Z" fill="${body}" stroke="${INK}" stroke-width="3"/>
  <ellipse cx="60" cy="102" rx="24" ry="16" fill="#fff" opacity=".6"/>
  <g class="sway"><path d="M60 31 C60 24 60 20 61 14" stroke="#3f9a6b" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M60 18 C48 6 35 11 38 20 C44 27 54 25 60 18 Z" fill="#8fdcae" stroke="#3f9a6b" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M61 16 C70 2 87 6 84 15 C78 23 67 22 61 16 Z" fill="#8fdcae" stroke="#3f9a6b" stroke-width="2.5" stroke-linejoin="round"/></g>
  ${hat}
  <ellipse cx="35" cy="86" rx="7" ry="4.5" fill="#ffb3a0" opacity=".85"/><ellipse cx="85" cy="86" rx="7" ry="4.5" fill="#ffb3a0" opacity=".85"/>
  ${eyes}${mouth}${glasses}
  <path d="M60 112 L47 105 L47 119 Z M60 112 L73 105 L73 119 Z" fill="${tieColor}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="60" cy="112" r="3.4" fill="${tieColor}" stroke="${INK}" stroke-width="2"/>
</svg>`;
}

// 小さな絵（80×80の箱で描く）
const G = {
  mountain: `<path d="M6 70 L32 22 L44 40 L54 28 L76 70 Z" fill="#9fd8b4" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 22 L26 34 L32 31 L37 36 Z" fill="#fff"/><path d="M20 64 Q34 56 30 48 Q26 42 38 38" fill="none" stroke="#fff6d0" stroke-width="3" stroke-dasharray="3 4" stroke-linecap="round"/><path d="M54 28 V10" stroke="${INK}" stroke-width="2.5"/><path d="M54 10 L68 14 L54 19 Z" fill="#f28520" stroke="${INK}" stroke-width="2"/>`,
  plaza: `<rect x="14" y="44" width="52" height="24" rx="4" fill="#ffe27a" stroke="${INK}" stroke-width="2.5"/><rect x="26" y="30" width="28" height="16" rx="3" fill="#fff1b8" stroke="${INK}" stroke-width="2.5"/><circle cx="40" cy="20" r="10" fill="#f28520" stroke="${INK}" stroke-width="2.5"/><path d="M35 30 L32 40 L40 36 L48 40 L45 30" fill="#f5a3b4" stroke="${INK}" stroke-width="2"/><text x="40" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="sans-serif">級</text>`,
  forest: `<rect x="18" y="50" width="6" height="18" fill="#a9754a"/><circle cx="21" cy="40" r="15" fill="#6cc48f" stroke="${INK}" stroke-width="2.5"/><rect x="50" y="46" width="6" height="22" fill="#a9754a"/><path d="M53 12 L72 50 L34 50 Z" fill="#4fae7a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="36" cy="66" r="5" fill="#f5a3b4"/><circle cx="62" cy="68" r="4" fill="#ffd54a"/>`,
  field: `<path d="M6 60 Q40 50 74 60 L74 72 L6 72 Z" fill="#c9925f" stroke="${INK}" stroke-width="2.5"/><path d="M20 58 V44 M40 54 V36 M60 58 V46" stroke="#3f9a6b" stroke-width="3" stroke-linecap="round"/><path d="M20 46 q-8-6-9 2 q6 4 9-2z M40 38 q-10-8-11 2 q7 5 11-2z M40 38 q10-8 11 2 q-7 5-11-2z M60 48 q8-6 9 2 q-6 4-9-2z" fill="#8fdcae" stroke="#3f9a6b" stroke-width="1.8"/><circle cx="40" cy="30" r="6" fill="#f5a3b4" stroke="${INK}" stroke-width="2"/><circle cx="40" cy="30" r="2.4" fill="#ffd54a"/>`,
  spring: `<ellipse cx="40" cy="60" rx="32" ry="12" fill="#9fd0f0" stroke="${INK}" stroke-width="2.5"/><ellipse cx="40" cy="58" rx="22" ry="6" fill="#cfeaff"/><path d="M40 52 V30" stroke="#7cc0f0" stroke-width="5" stroke-linecap="round"/><path d="M40 30 Q30 20 24 36 M40 30 Q50 20 56 36" fill="none" stroke="#7cc0f0" stroke-width="4" stroke-linecap="round"/><circle cx="22" cy="40" r="3" fill="#7cc0f0"/><circle cx="58" cy="40" r="3" fill="#7cc0f0"/>`,
  shop: `<rect x="14" y="34" width="52" height="34" rx="3" fill="#fff8ec" stroke="${INK}" stroke-width="2.5"/><path d="M10 34 L16 18 H64 L70 34 Z" fill="#f28520" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M26 18 L22 34 M40 18 V34 M54 18 L58 34" stroke="#fff" stroke-width="5"/><rect x="34" y="46" width="14" height="22" fill="#9fd0f0" stroke="${INK}" stroke-width="2"/><rect x="18" y="42" width="12" height="10" fill="#ffe27a" stroke="${INK}" stroke-width="2"/>`,
  book: `<path d="M40 22 Q26 16 10 20 V64 Q26 60 40 66 Q54 60 70 64 V20 Q54 16 40 22 Z" fill="#ffc7d1" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 22 V66" stroke="${INK}" stroke-width="2.5"/><path d="M18 32 H32 M18 40 H32 M48 32 H62 M48 40 H58" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="56" cy="52" r="6" fill="#ffd54a" stroke="${INK}" stroke-width="2"/>`,
  museum: `<path d="M8 30 L40 12 L72 30 Z" fill="#bcdcfb" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><rect x="12" y="30" width="56" height="6" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M20 36 V62 M33 36 V62 M47 36 V62 M60 36 V62" stroke="#fff" stroke-width="6"/><path d="M20 36 V62 M33 36 V62 M47 36 V62 M60 36 V62" stroke="${INK}" stroke-width="1.5" opacity=".4"/><rect x="8" y="62" width="64" height="8" rx="2" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="40" cy="23" r="4" fill="#ffd54a"/>`,
  stage: `<rect x="8" y="52" width="64" height="16" rx="3" fill="#c9925f" stroke="${INK}" stroke-width="2.5"/><path d="M8 14 H72 V20 Q60 30 50 20 Q40 30 30 20 Q20 30 8 20 Z" fill="#f5a3b4" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M10 20 V52 M70 20 V52" stroke="#e8706a" stroke-width="5"/><circle cx="40" cy="40" r="7" fill="#ffd54a" stroke="${INK}" stroke-width="2"/><path d="M40 47 V52" stroke="${INK}" stroke-width="2.5"/>`,
  lighthouse: `<path d="M30 68 L34 26 H46 L50 68 Z" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 46 H48 L49 56 H31 Z" fill="#f28520"/><rect x="31" y="16" width="18" height="10" rx="2" fill="#ffe27a" stroke="${INK}" stroke-width="2.5"/><path d="M28 16 L40 6 L52 16 Z" fill="#e8706a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M52 20 L74 14 M52 22 L74 28" stroke="#ffd54a" stroke-width="3" stroke-linecap="round"/><path d="M8 70 Q24 64 40 70 Q56 76 72 70" stroke="#7cc0f0" stroke-width="3" fill="none"/>`,
  post: `<rect x="22" y="18" width="36" height="36" rx="8" fill="#e8706a" stroke="${INK}" stroke-width="2.5"/><rect x="30" y="28" width="20" height="5" rx="2" fill="${INK}"/><rect x="36" y="54" width="8" height="16" fill="#a9754a" stroke="${INK}" stroke-width="2"/><path d="M48 8 L66 12 L60 22 Z" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="40" cy="44" r="4" fill="#ffd54a"/>`,
  tent: `<path d="M8 66 L40 14 L72 66 Z" fill="#8fdcae" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 14 L30 66 H50 Z" fill="#fff8ec" stroke="${INK}" stroke-width="2"/><path d="M40 14 V6 L52 10 L40 14" fill="#f28520" stroke="${INK}" stroke-width="2"/><rect x="54" y="48" width="14" height="10" rx="2" fill="#bcdcfb" stroke="${INK}" stroke-width="2" transform="rotate(-8 61 53)"/>`,
  factory: `<path d="M8 68 V36 L26 46 V36 L44 46 V36 L62 46 V20 H72 V68 Z" fill="#bcdcfb" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><rect x="16" y="54" width="10" height="8" fill="#ffe27a"/><rect x="34" y="54" width="10" height="8" fill="#ffe27a"/><circle cx="68" cy="12" r="5" fill="#fff" stroke="#bbb" stroke-width="2"/>`,
  bus: `<rect x="8" y="20" width="64" height="38" rx="9" fill="#ffe27a" stroke="${INK}" stroke-width="2.5"/><rect x="14" y="26" width="14" height="12" rx="2" fill="#bcdcfb" stroke="${INK}" stroke-width="2"/><rect x="32" y="26" width="14" height="12" rx="2" fill="#bcdcfb" stroke="${INK}" stroke-width="2"/><rect x="50" y="26" width="16" height="22" rx="2" fill="#bcdcfb" stroke="${INK}" stroke-width="2"/><circle cx="22" cy="60" r="7" fill="${INK}"/><circle cx="58" cy="60" r="7" fill="${INK}"/>`,
  tablet: `<rect x="18" y="10" width="44" height="60" rx="8" fill="#5a3d2b"/><rect x="22" y="16" width="36" height="46" rx="3" fill="#bcdcfb"/><circle cx="40" cy="66" r="2" fill="#fff"/><path d="M32 32 L48 40 L32 48 Z" fill="#f28520"/>`,
  onigiri: `<path d="M40 12 C58 12 72 50 70 60 C68 70 12 70 10 60 C8 50 22 12 40 12 Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><rect x="26" y="46" width="28" height="22" rx="3" fill="#3a5a40"/><circle cx="40" cy="34" r="4" fill="#e8706a"/>`,
  juice: `<path d="M24 22 H56 L52 70 H28 Z" fill="#ffe27a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M26 36 H54" stroke="#fff" stroke-width="3"/><path d="M46 22 L54 6" stroke="#e8706a" stroke-width="4" stroke-linecap="round"/><circle cx="58" cy="26" r="9" fill="#fff1b8" stroke="${INK}" stroke-width="2"/>`,
  map: `<path d="M10 18 L28 12 L52 20 L70 14 V62 L52 68 L28 60 L10 66 Z" fill="#fff1b8" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M28 12 V60 M52 20 V68" stroke="${INK}" stroke-width="1.5" opacity=".5"/><path d="M18 50 Q30 36 40 44 T60 30" stroke="#e8706a" stroke-width="3" fill="none" stroke-dasharray="3 4"/><circle cx="60" cy="30" r="4" fill="#e8706a"/>`,
  net: `<path d="M16 66 L44 34" stroke="#a9754a" stroke-width="5" stroke-linecap="round"/><ellipse cx="54" cy="24" rx="18" ry="14" fill="rgba(188,220,251,.5)" stroke="${INK}" stroke-width="2.5"/><path d="M40 20 H68 M42 30 H66 M50 11 V37 M60 12 V36" stroke="${INK}" stroke-width="1.2" opacity=".5"/><text x="54" y="29" text-anchor="middle" font-size="14" font-weight="700" fill="#f28520" font-family="sans-serif">?</text>`,
  wheel: `<circle cx="40" cy="40" r="28" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M40 40 L40 12 A28 28 0 0 1 64 26 Z" fill="#f5a3b4"/><path d="M40 40 L64 26 A28 28 0 0 1 64 54 Z" fill="#ffe27a"/><path d="M40 40 L64 54 A28 28 0 0 1 40 68 Z" fill="#8fdcae"/><path d="M40 40 L40 68 A28 28 0 0 1 16 54 Z" fill="#bcdcfb"/><path d="M40 40 L16 54 A28 28 0 0 1 16 26 Z" fill="#ffc7d1"/><path d="M40 40 L16 26 A28 28 0 0 1 40 12 Z" fill="#fff1b8"/><circle cx="40" cy="40" r="5" fill="${INK}"/><path d="M40 4 L35 12 H45 Z" fill="#f28520"/>`,
  brush: `<path d="M18 62 L52 20" stroke="#a9754a" stroke-width="7" stroke-linecap="round"/><path d="M52 20 L62 10 Q70 14 66 22 L58 28 Z" fill="#f28520" stroke="${INK}" stroke-width="2"/><path d="M10 70 Q20 56 30 64" stroke="#8fdcae" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  crown: `<path d="M12 58 L16 24 L30 40 L40 18 L50 40 L64 24 L68 58 Z" fill="#ffd54a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><rect x="12" y="58" width="56" height="8" rx="2" fill="#f28520" stroke="${INK}" stroke-width="2"/><circle cx="40" cy="46" r="4" fill="#e8706a"/>`,
  heart: `<path d="M40 66 C10 46 10 22 26 18 C34 16 40 24 40 28 C40 24 46 16 54 18 C70 22 70 46 40 66 Z" fill="#f5a3b4" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="30" cy="30" r="4" fill="#fff" opacity=".8"/>`,
  smile: `<circle cx="40" cy="40" r="28" fill="#ffe27a" stroke="${INK}" stroke-width="2.5"/><circle cx="30" cy="34" r="3.5" fill="${INK}"/><circle cx="50" cy="34" r="3.5" fill="${INK}"/><path d="M28 46 Q40 58 52 46" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  jar: `<rect x="20" y="22" width="40" height="46" rx="10" fill="rgba(188,220,251,.6)" stroke="${INK}" stroke-width="2.5"/><rect x="24" y="12" width="32" height="10" rx="3" fill="#f28520" stroke="${INK}" stroke-width="2"/><circle cx="34" cy="56" r="6" fill="#ffd54a" stroke="#c99400" stroke-width="2"/><circle cx="46" cy="50" r="6" fill="#ffd54a" stroke="#c99400" stroke-width="2"/><circle cx="40" cy="60" r="6" fill="#ffd54a" stroke="#c99400" stroke-width="2"/>`,
  puzzle: `<path d="M14 24 H32 Q30 14 38 14 Q46 14 44 24 H62 V40 Q72 38 72 46 Q72 54 62 52 V68 H14 Z" fill="#8fdcae" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 24 V68 M14 46 H62" stroke="${INK}" stroke-width="1.6" opacity=".4"/>`,
  cookie: `<circle cx="40" cy="40" r="27" fill="#e5b072" stroke="${INK}" stroke-width="2.5"/><circle cx="30" cy="32" r="4" fill="#6b4a32"/><circle cx="50" cy="30" r="3" fill="#6b4a32"/><circle cx="46" cy="48" r="4" fill="#6b4a32"/><circle cx="30" cy="50" r="3" fill="#6b4a32"/>`,
  seed: `<ellipse cx="40" cy="50" rx="16" ry="20" fill="#c9925f" stroke="${INK}" stroke-width="2.5"/><path d="M40 30 V16" stroke="#3f9a6b" stroke-width="3" stroke-linecap="round"/><path d="M40 20 q-12-10-14 2 q8 6 14-2z M40 18 q12-10 14 2 q-8 6-14-2z" fill="#8fdcae" stroke="#3f9a6b" stroke-width="2"/>`,
  star: `<path d="M40 8 L49 30 L72 31 L54 46 L60 70 L40 56 L20 70 L26 46 L8 31 L31 30 Z" fill="#ffd54a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,
  flower: `<path d="M40 44 V72" stroke="#3f9a6b" stroke-width="4"/><g fill="#f5a3b4" stroke="${INK}" stroke-width="2"><circle cx="40" cy="20" r="10"/><circle cx="56" cy="32" r="10"/><circle cx="50" cy="50" r="10"/><circle cx="30" cy="50" r="10"/><circle cx="24" cy="32" r="10"/></g><circle cx="40" cy="36" r="9" fill="#ffd54a" stroke="${INK}" stroke-width="2"/>`,
  coin: `<circle cx="40" cy="40" r="28" fill="#ffd54a" stroke="#c99400" stroke-width="3"/><circle cx="40" cy="40" r="20" fill="none" stroke="#fff3b0" stroke-width="3"/><text x="40" y="49" text-anchor="middle" font-size="26" font-weight="700" fill="#b07c00" font-family="sans-serif">C</text>`,
  letter: `<rect x="10" y="20" width="60" height="42" rx="6" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M12 24 L40 46 L68 24" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 48 C30 40 32 32 38 34 C40 34 40 36 40 37 C40 36 40 34 42 34 C48 32 50 40 40 48 Z" fill="#e8706a"/>`,
  island: `<ellipse cx="40" cy="58" rx="32" ry="12" fill="#7cc0f0"/><path d="M14 56 Q16 36 40 34 Q64 36 66 56 Z" fill="#8fdcae" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M44 36 V16" stroke="#a9754a" stroke-width="4"/><path d="M44 18 Q34 10 26 16 M44 18 Q54 8 62 14 M44 18 Q40 26 32 28 M44 18 Q52 24 58 26" stroke="#3f9a6b" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  note: `<rect x="16" y="10" width="48" height="60" rx="6" fill="#bcdcfb" stroke="${INK}" stroke-width="2.5"/><rect x="16" y="10" width="10" height="60" rx="4" fill="#7cc0f0" stroke="${INK}" stroke-width="2.5"/><path d="M34 26 H56 M34 36 H56 M34 46 H48" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M48 56 l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#ffd54a" stroke="${INK}" stroke-width="1.5"/>`,
  sprout: `<path d="M40 66 V36" stroke="#3f9a6b" stroke-width="4" stroke-linecap="round"/><path d="M40 42 q-20-16-26 0 q12 10 26 0z M40 38 q20-20 28-2 q-12 12-28 2z" fill="#8fdcae" stroke="#3f9a6b" stroke-width="2.5"/><path d="M20 68 H60" stroke="#c9925f" stroke-width="5" stroke-linecap="round"/>`,
  bud: `<path d="M40 70 V34" stroke="#3f9a6b" stroke-width="4"/><path d="M40 50 q-16-10-20 2 q10 6 20-2z M40 46 q16-12 22 0 q-10 8-22 0z" fill="#8fdcae" stroke="#3f9a6b" stroke-width="2.2"/><path d="M40 34 C30 30 32 14 40 10 C48 14 50 30 40 34 Z" fill="#f5a3b4" stroke="${INK}" stroke-width="2.2"/>`,
};

export function icon(name, { size = 48, label = '' } = {}) {
  const g = G[name] || G.star;
  return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${g}</svg>`;
}
export const iconG = (name) => G[name] || G.star;

export function starSvg(on) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" fill="${on ? '#ffc93c' : '#efe3cf'}" stroke="${on ? '#d49a00' : '#d9c7ab'}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
}
export const stars = (n, max = 3) => `<span class="stars" role="img" aria-label="ほし ${n} / ${max}">${Array.from({ length: max }, (_, i) => starSvg(i < n)).join('')}</span>`;

// 島マップ（横400×縦560）
export function islandMap(places, label) {
  const spots = places.map((p) => `<g transform="translate(${p.x - 30} ${p.y - 52}) scale(.75)">${iconG(p.icon)}</g>`).join('');
  const cloud = (x, y, s, c) => `<g class="cloud ${c}"><g transform="translate(${x} ${y}) scale(${s})"><path d="M0 20 C0 8 14 4 20 12 C24 0 46 0 48 14 C60 12 64 26 54 30 H6 C-2 30 -2 22 0 20 Z" fill="#fff" opacity=".95"/></g></g>`;
  return `<svg viewBox="0 0 400 560" role="img" aria-label="${label}">
  <defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9f1ff"/><stop offset=".3" stop-color="#bfe6fb"/><stop offset="1" stop-color="#a6dbf7"/></linearGradient>
  <radialGradient id="grass" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#d8f3c6"/><stop offset="1" stop-color="#b5e3a0"/></radialGradient></defs>
  <rect width="400" height="560" fill="url(#sea)"/>
  <g class="twinkle"><path d="M30 40 l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fff6b0"/></g>
  <g class="twinkle d2"><circle cx="360" cy="30" r="4" fill="#fff6b0"/></g>
  <g class="twinkle d3"><circle cx="300" cy="60" r="3" fill="#fff"/></g>
  ${cloud(20, 20, 1, '')}${cloud(220, 6, .8, 'c2')}${cloud(120, 44, .6, 'c3')}
  <g class="wave" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"><path d="M14 330 q10 -8 20 0 t20 0"/><path d="M350 160 q10 -8 20 0 t20 0"/><path d="M340 540 q10 -8 20 0 t20 0"/><path d="M20 540 q10 -8 20 0"/></g>
  <path d="M200 72 C300 66 372 120 370 220 C368 300 390 380 360 450 C330 530 250 548 190 546 C110 544 40 520 30 440 C20 370 46 320 40 250 C34 160 90 78 200 72 Z" fill="#fbe7b5" stroke="#f0cf8a" stroke-width="3"/>
  <path transform="translate(12 19) scale(.94)" d="M200 72 C300 66 372 120 370 220 C368 300 390 380 360 450 C330 530 250 548 190 546 C110 544 40 520 30 440 C20 370 46 320 40 250 C34 160 90 78 200 72 Z" fill="url(#grass)"/>
  <path d="M118 120 C160 140 200 150 232 152 S300 190 318 206 M318 206 C280 240 230 250 200 262 S120 260 82 262 M200 262 C250 290 290 300 316 318 M316 318 C260 350 220 360 186 372 S110 380 78 390 M186 372 C240 390 280 400 304 420 M304 420 C260 450 230 460 200 470 M200 470 C250 480 290 490 318 500 M200 470 C150 480 110 490 78 494" fill="none" stroke="#fff7dc" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 12" opacity=".95"/>
  <g transform="translate(350 372)"><path d="M0 0 V-24" stroke="#a9754a" stroke-width="4"/><path d="M0 -22 q-10 -8 -18 -2 M0 -22 q10 -10 18 -4 M0 -22 q-4 8 -12 10 M0 -22 q6 8 12 8" stroke="#3f9a6b" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  <g transform="translate(44 330)"><path d="M0 0 V-22" stroke="#a9754a" stroke-width="4"/><path d="M0 -20 q-10 -8 -16 -2 M0 -20 q10 -10 16 -4" stroke="#3f9a6b" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  <g fill="#f5a3b4"><circle cx="150" cy="210" r="3"/><circle cx="260" cy="250" r="3"/><circle cx="140" cy="450" r="3"/><circle cx="250" cy="420" r="3"/></g>
  <g fill="#ffd54a"><circle cx="160" cy="318" r="3"/><circle cx="270" cy="470" r="3"/></g>
  <g transform="translate(362 312)"><g class="bounce"><circle r="8" fill="#ffd54a" stroke="#c99400" stroke-width="2"/></g></g>
  <g transform="translate(270 300)"><g class="bounce d2"><circle r="6" fill="#ffd54a" stroke="#c99400" stroke-width="2"/></g></g>
  <g transform="translate(372 110)" class="wave"><path d="M-14 0 H14 L8 8 H-8 Z" fill="#e8706a" stroke="${INK}" stroke-width="2"/><path d="M0 0 V-18 L10 -4 Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/></g>
  ${spots}
</svg>`;
}
