// 安全チェック：子どもの入力から「暴言」「個人情報の兆候」を見つける。
// 本番では、サーバー側でも同じチェックと人の目による確認を必ず行います（README参照）。

export const CAT_LABEL = {
  phone: '電話番号', address: '住所', email: 'メール', school: '学校名', sns: 'LINE・SNS', url: 'URL・外部サイト', abuse: '暴言', private: '個人情報の話題',
};

// カタカナ→ひらがな、全角→半角、小文字に
function norm(s) {
  return String(s || '').normalize('NFKC').toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}
// よく使う言葉で、NGワードの一部を含むもの（まちがって止めないため先に消す）
const ALLOW = ['ばかり', 'おんらいん', 'くずれ', 'くずし', 'くずもち', 'ぱいん', 'がいどらいん', 'らいんあっぷ', 'きもいり', 'しねま', 'idea', 'aidea', 'ころすけ'];

const RULES = [
  ['phone', /(\d[\s\-ー−‐()]*){10,}/],
  ['phone', /でんわばんごう|電話番号|けいたいばんごう|携帯番号|ばんごうおしえ|番号おしえ|番号教え/],
  ['address', /〒|\d{3}[-ー−‐]\d{4}|丁目|ちょうめ|番地|ばんち|号室|ごうしつ|じゅうしょ|住所|すんでる|住んでる|すんでいる|住んでいる/],
  ['email', /[a-z0-9._%+-]+@[a-z0-9.-]+|めあど|めーるあどれす|gmail|icloud/],
  ['sns', /line|らいん|いんすた|insta|tiktok|てぃっくとっく|twitter|ついったー|discord|でぃすこ|ゆーちゅーぶ|youtube|ふぉろー|\bdm\b|\bsns\b|(^|[^a-z])id([^a-z]|$)|あいでぃー|あかうんと|ぐるーぷちゃっと/],
  ['url', /https?:|www\.|\.com|\.jp|\.net|どっとこむ/],
  ['abuse', /しね|死ね|ころす|殺す|きえろ|消えろ|うざい|うぜー|きもい|きしょい|ばか|ばーか|あほ|くず|ぶす|でぶ|だまれ|ぶっころ|ころすぞ|ちね/],
];
const SCHOOL = /([\p{Script=Han}\p{Script=Katakana}ぁ-んー]{1,8})(小学校|中学校|しょうがっこう|ちゅうがっこう|幼稚園|ようちえん|保育園|ほいくえん|学園|がくえん|小学|中学)/u;
const GENERIC = /^(きょう|あした|きのう|いま|ぼくの|わたしの|おれの|うちの|今日|明日|昨日|今)$/;

export function detect(text) {
  const raw = String(text || '');
  let t = norm(raw);
  for (const a of ALLOW) t = t.split(a).join('　');
  const cats = new Set();
  for (const [cat, re] of RULES) if (re.test(t)) cats.add(cat);
  const m = norm(raw.replace(/\s/g, '、')).match(SCHOOL);
  if (m && !GENERIC.test(m[1]) && !/[のはでにをがもとへや]$/.test(m[1])) cats.add('school');
  if (/学校名|がっこうめい|がっこうのなまえ|学校の名前/.test(t)) cats.add('school');
  return { ok: cats.size === 0, cats: [...cats] };
}
export const isPrivateCat = (c) => c !== 'abuse';
