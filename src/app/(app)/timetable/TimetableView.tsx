"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CalendarTabs } from "@/components/CalendarTabs";
import { cx } from "@/components/ui";
import { PERIODS, weekdayOf } from "@/lib/date";
import type { Course, Weekday } from "@/lib/types";

const DAYS: Weekday[] = ["月", "火", "水", "木", "金", "土", "日"];
const TERMS = ["1学期", "2学期", "3学期"];

export function TimetableView({ courses, today }: { courses: Course[]; today: string }) {
  const [term, setTerm] = useState("2学期");
  const [selected, setSelected] = useState<Course | null>(null);
  const todayDay = weekdayOf(today);

  const find = (day: Weekday, period: number) => courses.find((c) => c.day === day && c.periods.includes(period)) ?? null;

  return (
    <div className="space-y-3">
      <CalendarTabs current="timetable" />

      <div className="px-6">
        <div className="relative inline-block">
          <select
            aria-label="学期を選択"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="h-[35px] w-[154px] appearance-none rounded-lg border border-line bg-white pl-3 pr-8 text-[12px] font-medium text-navy"
          >
            {TERMS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <ChevronDown size={16} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-navy" />
        </div>
      </div>

      <section className="card mx-6 overflow-hidden rounded-[10px] py-3">
        <div className="flex">
          <div className="w-[58px] shrink-0 pt-[40px]">
            {PERIODS.map((p) => (
              <div key={p.no} className="mb-[13px] flex h-[58px] flex-col items-center justify-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eaf6fb] text-[11px] font-bold text-navy">{p.no}限</span>
                <span className="mt-0.5 text-[10px] text-sub">{p.start}</span>
              </div>
            ))}
          </div>
          <div className="no-scrollbar flex-1 overflow-x-auto pr-2">
            <div className="grid w-[501px] grid-cols-7 gap-x-[14px]" style={{ gridTemplateColumns: "repeat(7, 59px)" }}>
              {DAYS.map((d) => (
                <div key={d} className={cx("flex h-[36px] items-center justify-center text-[14px] font-bold", d === todayDay ? "text-accent" : "text-navy")}>
                  {d}
                </div>
              ))}
              {PERIODS.map((p) =>
                DAYS.map((d) => {
                  const c = find(d, p.no);
                  const active = !!c && selected?.id === c.id;
                  return (
                    <button
                      key={`${d}${p.no}`}
                      type="button"
                      disabled={!c}
                      onClick={() => c && setSelected(c)}
                      aria-label={c ? `${d}曜 ${p.no}限 ${c.name}` : `${d}曜 ${p.no}限 授業なし`}
                      className={cx(
                        "mb-[13px] h-[58px] rounded-[14px] p-1 text-[9px] font-bold leading-[11px] text-navy transition",
                        c ? "bg-cell active:opacity-80" : "bg-cell/60",
                        active && "ring-2 ring-navy",
                      )}
                    >
                      {c ? <span className="line-clamp-4 break-all">{c.name}</span> : null}
                    </button>
                  );
                }),
              )}
            </div>
          </div>
        </div>
        <p className="px-4 pt-1 text-right text-[10px] text-sub">← 横にスクロールできます</p>
      </section>

      <section className="card mx-6 min-h-[88px] p-4">
        {selected ? (
          <div>
            <p className="text-[16px] font-bold leading-6 text-navy">{selected.name}</p>
            <p className="mt-1 text-[12px] text-sub2">
              {selected.day}曜日 {selected.periods.join("・")}限（{PERIODS[selected.periods[0] - 1].start}〜{PERIODS[selected.periods[selected.periods.length - 1] - 1].end}）
            </p>
            <p className="mt-1 text-[12px] text-sub2">
              {selected.room} ／ 講師：{selected.teacher} ／ {selected.credits}単位
            </p>
          </div>
        ) : (
          <p className="text-[14px] font-bold text-sub2">科目を選択すると、詳細が表示されます。</p>
        )}
      </section>
    </div>
  );
}
