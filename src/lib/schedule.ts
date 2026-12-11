import { PERIODS, weekdayOf } from "./date";
import type { AttendanceRecord, Course, Weekday } from "./types";

export type DaySlot = { period: number; course: Course | null };

/** 指定した曜日の 1〜5限 を返す(授業なしは course: null) */
export function slotsForWeekday(courses: Course[], day: Weekday): DaySlot[] {
  return PERIODS.map((p) => ({
    period: p.no,
    course: courses.find((c) => c.day === day && c.periods.includes(p.no)) ?? null,
  }));
}

export function slotsForDate(courses: Course[], ymd: string): DaySlot[] {
  return slotsForWeekday(courses, weekdayOf(ymd));
}

export function attendanceStats(courses: Course[]) {
  const total = courses.reduce((s, c) => s + c.totalClasses, 0);
  const absent = courses.reduce((s, c) => s + c.absences, 0);
  const attended = total - absent;
  const rate = total === 0 ? 0 : Math.floor((attended / total) * 1000) / 10;
  const credits = courses.reduce((s, c) => s + c.credits, 0);
  return { total, attended, absent, rate, credits };
}

export function attendanceOn(records: AttendanceRecord[], ymd: string) {
  return records.filter((r) => r.date === ymd);
}

export const STATUS_LABEL = { present: "出席", late: "遅刻", absent: "欠席" } as const;
