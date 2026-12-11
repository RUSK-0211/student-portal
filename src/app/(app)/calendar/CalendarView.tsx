"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CalendarTabs } from "@/components/CalendarTabs";
import { Badge, cx } from "@/components/ui";
import { PERIODS, jaMonthDay, pad, parseYmd, shortDate } from "@/lib/date";
import { useAssignments } from "@/lib/useAssignments";
import type { Assignment, CalendarEvent, Exam } from "@/lib/types";

type Item =
  | { kind: "event"; id: string; title: string; sub: string; badge: string; tone: "blue" | "gray" }
  | { kind: "assignment"; id: string; title: string; sub: string; badge: string; tone: "red" | "green" }
  | { kind: "exam"; id: string; title: string; sub: string; badge: string; tone: "orange" };

const DAY_HEAD = ["月", "火", "水", "木", "金", "土", "日"];

export function CalendarView({
  today,
  events,
  exams,
  assignments,
}: {
  today: string;
  events: CalendarEvent[];
  exams: Exam[];
  assignments: Assignment[];
}) {
  const t = parseYmd(today);
  const [ym, setYm] = useState({ y: t.getFullYear(), m: t.getMonth() });
  const [selected, setSelected] = useState(today);
  const { assignments: allAssignments } = useAssignments(assignments);

  // 日付 -> その日の予定
  const byDate = useMemo(() => {
    const map = new Map<string, Item[]>();
    const push = (date: string, item: Item) => map.set(date, [...(map.get(date) ?? []), item]);
    for (const e of events) {
      const time = e.startTime === "00:00" ? "終日" : `${e.startTime}–${e.endTime}`;
      push(e.date, {
        kind: "event",
        id: e.id,
        title: e.title,
        sub: [time, e.place].filter(Boolean).join("｜"),
        badge: e.kind === "personal" ? "個人" : "学校",
        tone: e.kind === "personal" ? "blue" : "gray",
      });
    }
    for (const a of allAssignments) {
      push(a.due, {
        kind: "assignment",
        id: a.id,
        title: a.title,
        sub: `科目：${a.subject || "—"}　／　期限：${shortDate(a.due).replace("（", "(").replace("）", ")")}`,
        badge: a.submitted ? "提出済" : "未提出",
        tone: a.submitted ? "green" : "red",
      });
    }
    for (const x of exams) {
      push(x.date, {
        kind: "exam",
        id: x.id,
        title: `試験：${x.courseName}`,
        sub: `${x.period}限 ${PERIODS[x.period - 1].start}〜｜${x.room}｜${x.allowed}`,
        badge: "試験",
        tone: "orange",
      });
    }
    return map;
  }, [events, exams, allAssignments]);

  const first = new Date(ym.y, ym.m, 1);
  const startOffset = (first.getDay() + 6) % 7; // 月曜始まり
  const daysInMonth = new Date(ym.y, ym.m + 1, 0).getDate();
  const cells: (string | null)[] = [
    ...Array<null>(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => `${ym.y}-${pad(ym.m + 1)}-${pad(i + 1)}`),
  ];

  const move = (diff: number) => {
    const d = new Date(ym.y, ym.m + diff, 1);
    setYm({ y: d.getFullYear(), m: d.getMonth() });
  };

  const items = byDate.get(selected) ?? [];

  return (
    <div className="space-y-3">
      <CalendarTabs current="calendar" />

      <div className="flex items-center justify-between px-6">
        <button type="button" onClick={() => move(-1)} aria-label="前の月" className="flex size-[38px] items-center justify-center rounded-full bg-white text-navy shadow-card">
          <ChevronLeft size={20} />
        </button>
        <p className="text-[18px] font-bold text-navy">
          {ym.y}年{ym.m + 1}月
        </p>
        <button type="button" onClick={() => move(1)} aria-label="次の月" className="flex size-[38px] items-center justify-center rounded-full bg-white text-navy shadow-card">
          <ChevronRight size={20} />
        </button>
      </div>

      <section className="card mx-6 px-2.5 pb-3 pt-2">
        <div className="grid grid-cols-7 text-center text-[14px] font-bold text-navy">
          {DAY_HEAD.map((d) => (
            <div key={d} className="flex h-10 items-center justify-center">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-[7px]">
          {cells.map((ymd, i) => {
            if (!ymd) return <div key={`b${i}`} />;
            const has = byDate.has(ymd);
            const isSel = ymd === selected;
            return (
              <button
                key={ymd}
                type="button"
                onClick={() => setSelected(ymd)}
                aria-label={jaMonthDay(ymd)}
                aria-pressed={isSel}
                className={cx(
                  "relative mx-auto flex h-[42px] w-10 items-center justify-center rounded-[12px] text-[14px] font-medium transition-colors",
                  isSel ? "bg-navy text-white" : "bg-cell text-navy",
                  ymd === today && !isSel && "ring-2 ring-accent",
                )}
              >
                {parseYmd(ymd).getDate()}
                {has && <span className={cx("absolute bottom-[3px] h-[2px] w-2 rounded", isSel ? "bg-white" : "bg-navy")} />}
              </button>
            );
          })}
        </div>
      </section>

      <section className="card mx-6 p-3.5">
        <h2 className="border-b border-sky/30 pb-1 text-[15px] font-bold text-navy">{jaMonthDay(selected)}の予定</h2>
        {items.length === 0 ? (
          <p className="py-4 text-center text-[12px] text-sub">予定はありません</p>
        ) : (
          <ul className="divide-y divide-divider">
            {items.map((it) => (
              <li key={`${it.kind}${it.id}`} className="flex items-start justify-between gap-2 py-2">
                <div className="min-w-0">
                  <p className="text-[14px] font-bold leading-5 text-navy">{it.title}</p>
                  <p className="text-[11px] leading-4 text-sub2">{it.sub}</p>
                </div>
                <Badge tone={it.tone}>{it.badge}</Badge>
              </li>
            ))}
          </ul>
        )}
        <div className="text-right">
          <Link href="/assignments" className="text-[10px] font-medium text-sky">
            すべて見る＞
          </Link>
        </div>
      </section>
    </div>
  );
}
