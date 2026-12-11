import { PERIODS, addDays, diffDays, jaMonthDay, shortDate, slashDate } from "./date";
import { attendanceStats, slotsForDate } from "./schedule";
import type { Assignment, CalendarEvent, Course, Exam, Notice } from "./types";

type Ctx = {
  today: string;
  courses: Course[];
  assignments: Assignment[];
  exams: Exam[];
  notices: Notice[];
  events: CalendarEvent[];
};

const classesText = (courses: Course[], ymd: string) => {
  const lines = slotsForDate(courses, ymd)
    .filter((s) => s.course)
    .map((s) => `${s.period}限 ${PERIODS[s.period - 1].start}〜 ${s.course!.name}（${s.course!.room}）`);
  return lines.length ? lines.join("\n") : "授業はありません。";
};

/** ルールベースの簡易回答(Phase 1)。Phase 2 で LLM / 検索に差し替え可能 */
export function answer(q: string, c: Ctx): string {
  const text = q.replace(/\s/g, "");

  if (/明日/.test(text)) {
    const tmr = addDays(c.today, 1);
    return `${jaMonthDay(tmr)}の時間割です。\n${classesText(c.courses, tmr)}`;
  }

  if (/予定|時間割|今日/.test(text)) {
    const evs = c.events.filter((e) => e.date <= c.today && e.endDate >= c.today);
    const evText = evs.length ? `\n\n【予定】\n${evs.map((e) => `・${e.startTime}〜 ${e.title}`).join("\n")}` : "";
    return `${jaMonthDay(c.today)}の予定です。\n${classesText(c.courses, c.today)}${evText}`;
  }

  if (/課題|宿題|提出/.test(text)) {
    const todo = c.assignments.filter((a) => !a.submitted).sort((a, b) => a.due.localeCompare(b.due));
    if (!todo.length) return "未提出の課題はありません。";
    return `未提出の課題は${todo.length}件です。\n${todo
      .map((a) => {
        const n = diffDays(c.today, a.due);
        return `・${a.title}（${a.subject || "科目未設定"}）${shortDate(a.due)} ${n < 0 ? "期限切れ" : n === 0 ? "今日まで" : `残り${n}日`}`;
      })
      .join("\n")}`;
  }

  if (/試験|テスト/.test(text)) {
    const list = c.exams.filter((e) => e.date >= c.today).sort((a, b) => a.date.localeCompare(b.date));
    if (!list.length) return "予定されている試験はありません。";
    return `試験情報です。\n${list
      .map((e) => `・${slashDate(e.date)} ${e.period}限 ${e.courseName}（${e.room}／${e.allowed}）`)
      .join("\n")}`;
  }

  if (/お知らせ|連絡|休講|補講/.test(text)) {
    const top = c.notices.slice(0, 3);
    return `最近のお知らせです。\n${top.map((n) => `・${n.important ? "【重要】" : ""}${n.title}`).join("\n")}`;
  }

  if (/出席|出欠|欠席|遅刻/.test(text)) {
    const s = attendanceStats(c.courses);
    return `今学期の出席率は${s.rate}%です（授業数${s.total}回 / 出席${s.attended}回 / 欠席${s.absent}回）。`;
  }

  return "うまく聞き取れませんでした。「今日の予定は？」「今出ている課題は？」「試験情報を教えて」のように聞いてみてください。";
}
