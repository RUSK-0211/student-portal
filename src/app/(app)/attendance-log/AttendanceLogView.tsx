"use client";

import { useState } from "react";
import { Minus, Triangle } from "lucide-react";
import { Badge, BackTitle, Segmented, type Tone } from "@/components/ui";
import { PERIODS, addDays } from "@/lib/date";
import { STATUS_LABEL, slotsForDate } from "@/lib/schedule";
import type { AttendanceRecord, Course } from "@/lib/types";

type Day = "today" | "yesterday";
const TONE: Record<AttendanceRecord["status"], Tone> = { present: "green", late: "orange", absent: "red" };

function Mark({ status }: { status?: AttendanceRecord["status"] }) {
  if (!status) return <Minus size={20} strokeWidth={3} className="text-sky" aria-label="授業なし" />;
  if (status === "present") return <span className="size-4 rounded-full bg-sky" role="img" aria-label="出席" />;
  if (status === "late") return <Triangle size={20} className="text-accent" strokeWidth={2} aria-label="遅刻" />;
  return <span className="text-[20px] font-bold leading-none text-[#b42318]" role="img" aria-label="欠席">×</span>;
}

export function AttendanceLogView({ today, courses, records }: { today: string; courses: Course[]; records: AttendanceRecord[] }) {
  const [day, setDay] = useState<Day>("today");
  const date = day === "today" ? today : addDays(today, -1);
  const label = day === "today" ? "今日" : "昨日";

  const slots = slotsForDate(courses, date).map((s) => ({
    ...s,
    rec: s.course ? records.find((r) => r.courseId === s.course!.id && r.date === date && r.period === s.period) : undefined,
  }));

  return (
    <div className="space-y-3">
      <BackTitle title="今日・昨日の出欠ログ" href="/grades" />
      <div className="px-6">
        <Segmented<Day>
          value={day}
          onChange={setDay}
          options={[
            { value: "today", label: "今日" },
            { value: "yesterday", label: "昨日" },
          ]}
        />
      </div>

      <section className="card mx-6 px-3 pb-3 pt-3">
        <h2 className="text-[16px] font-bold text-navy">{label}の出欠状況</h2>
        <ul className="mt-3 grid grid-cols-5 gap-1.5">
          {slots.map((s) => (
            <li key={s.period} className="flex h-[58px] flex-col items-center justify-between rounded-md bg-[#eef6fc] py-1.5">
              <span className="text-[12px] text-sub2">{s.period}限</span>
              <Mark status={s.rec?.status} />
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[12px] text-sub2">
          <span className="mr-2">○ 出席</span>
          <span className="mr-2">△ 遅刻</span>
          <span className="mr-2">× 欠席</span>
          <span>− 授業なし</span>
        </p>
      </section>

      <section className="card mx-6 px-3 pb-3 pt-3">
        <h2 className="text-[16px] font-bold text-navy">{day === "today" ? "本日" : "昨日"}の出欠履歴</h2>
        <ul className="mt-2 divide-y divide-divider">
          {slots.map((s) => (
            <li key={s.period} className="flex h-[58px] items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#dbeaf8] text-[11px] font-medium text-sub2">{s.period}限</span>
              <span className="flex-1">
                <span className="block text-[14px] font-bold leading-5 text-navy">{s.course ? s.course.name : "なし"}</span>
                {s.course && <span className="block text-[10px] text-sub2">{PERIODS[s.period - 1].start}〜／{s.course.room}</span>}
              </span>
              {s.rec && <Badge tone={TONE[s.rec.status]}>{STATUS_LABEL[s.rec.status]}</Badge>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
