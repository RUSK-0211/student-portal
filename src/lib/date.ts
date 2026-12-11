import type { Weekday } from "./types";

export const WEEKDAYS: Weekday[] = ["日", "月", "火", "水", "木", "金", "土"];

export const PERIODS = [
  { no: 1, start: "09:10", end: "10:40" },
  { no: 2, start: "10:50", end: "12:20" },
  { no: 3, start: "13:10", end: "14:40" },
  { no: 4, start: "14:50", end: "16:20" },
  { no: 5, start: "16:30", end: "18:00" },
] as const;

export function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function toYmd(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function parseYmd(s: string) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(ymd: string, n: number) {
  const d = parseYmd(ymd);
  d.setDate(d.getDate() + n);
  return toYmd(d);
}

export function diffDays(from: string, to: string) {
  return Math.round((parseYmd(to).getTime() - parseYmd(from).getTime()) / 86400000);
}

export function weekdayOf(ymd: string): Weekday {
  return WEEKDAYS[parseYmd(ymd).getDay()];
}

/** デモ用の「今日」。NEXT_PUBLIC_DEMO_TODAY が未設定なら実際の日付 */
export function getToday() {
  return process.env.NEXT_PUBLIC_DEMO_TODAY || toYmd(new Date());
}

/** 11/20(金) */
export function shortDate(ymd: string) {
  const d = parseYmd(ymd);
  return `${d.getMonth() + 1}/${pad(d.getDate())}（${WEEKDAYS[d.getDay()]}）`;
}

/** 11/12 */
export function md(ymd: string) {
  const d = parseYmd(ymd);
  return `${pad(d.getMonth() + 1)}/${pad(d.getDate())}`;
}

/** 2026/11/27 */
export function slashDate(ymd: string) {
  return ymd.replace(/-/g, "/");
}

export function jaMonthDay(ymd: string) {
  const d = parseYmd(ymd);
  return `${d.getMonth() + 1}月${d.getDate()}日（${WEEKDAYS[d.getDay()]}）`;
}

/** 期限までの残り日数ラベル */
export function remainLabel(today: string, due: string) {
  const n = diffDays(today, due);
  if (n < 0) return "期限切れ";
  if (n === 0) return "今日まで";
  return `残り${n}日`;
}
