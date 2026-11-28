export const FORMAT_LABEL: Record<string, string> = { online: 'オンライン', offline: '対面', both: 'オンライン・対面' };
export const CHANNEL_LABEL: Record<string, string> = { email: 'メール', line: 'LINE', both: 'メール＋LINE', preferred: '各自の希望' };
export const STAGE_KIND: Record<string, string> = { contest: 'コンテスト', presentation: '発表会', event: 'イベント', other: 'その他' };
export const MATERIAL_KIND: Record<string, string> = { contest: 'ビジネスコンテスト', media: 'メディア掲載', brand: 'ブランド素材', other: 'その他' };
export const SECTION_LABEL: Record<string, string> = { marketing: '集客ノウハウ', knowhow: 'ノウハウ共有' };

const tz = 'Asia/Tokyo';
export function fmtDate(d?: string | null) {
  if (!d) return '';
  const dt = new Date(d.length <= 10 ? d + 'T00:00:00+09:00' : d);
  return new Intl.DateTimeFormat('ja-JP', { timeZone: tz, year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' }).format(dt);
}
export function fmtDateTime(d?: string | null) {
  if (!d) return '';
  return new Intl.DateTimeFormat('ja-JP', { timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(d));
}
export function fmtTime(t?: string | null) { return t ? t.slice(0, 5) : ''; }

/** 日本時間の今日（YYYY-MM-DD） */
export function todayJST() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: tz }).format(new Date());
}
/** 今日から3ヶ月後（YYYY-MM-DD） */
export function plus3MonthsJST() {
  const [y, m, d] = todayJST().split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1 + 3, d));
  // 月末調整（例：11/30 → 2/28）
  if (dt.getUTCDate() !== d) dt.setUTCDate(0);
  return dt.toISOString().slice(0, 10);
}
export function str(v: FormDataEntryValue | null) {
  const s = (v ?? '').toString().trim();
  return s === '' ? null : s;
}
export const REPORT_KIND: Record<string, string> = { curriculum: 'カリキュラム実施報告', survey: '保護者アンケート', essay: '生徒の感想文' };
