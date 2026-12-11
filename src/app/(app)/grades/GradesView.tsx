"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpen, ChevronDown, ChevronRight, ListChecks } from "lucide-react";
import { Badge, Chip, Empty, PageTitle, cx } from "@/components/ui";
import { PERIODS } from "@/lib/date";
import { attendanceStats } from "@/lib/schedule";
import type { Course, Weekday } from "@/lib/types";

type Filter = "all" | "absent" | "zero";
type View = "list" | "timetable";
const DAYS: Weekday[] = ["月", "火", "水", "木", "金"];

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <label className="block flex-1">
      <span className="text-[11px] text-sub2">{label}</span>
      <span className="relative mt-0.5 block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full appearance-none rounded-card border border-line bg-white pl-3 pr-8 text-[13px] font-medium text-navy"
        >
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-navy" />
      </span>
    </label>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex-1 rounded-lg bg-[#eef6fc] py-1.5 text-center">
      <p className="text-[10px] leading-[14px] text-sub2">{label}</p>
      <p className="text-[18px] font-bold leading-6 text-navy">{value}</p>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex-1 rounded-md bg-[#eef6fc] py-1 text-center">
      <p className="text-[10px] leading-3 text-sub2">{label}</p>
      <p className="text-[14px] font-bold leading-[18px] text-navy">{value}</p>
    </div>
  );
}

export function GradesView({ courses }: { courses: Course[] }) {
  const [year, setYear] = useState("2026年度");
  const [term, setTerm] = useState("2学期");
  const [view, setView] = useState<View>("list");
  const [kw, setKw] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const s = attendanceStats(courses);
  const list = courses.filter((c) => {
    if (kw.trim() && !c.name.includes(kw.trim())) return false;
    if (filter === "absent") return c.absences > 0;
    if (filter === "zero") return c.absences === 0;
    return true;
  });

  return (
    <div className="space-y-3">
      <PageTitle>成績・出欠管理</PageTitle>

      <section className="card mx-6 px-4 pb-3 pt-2.5">
        <div className="flex gap-3">
          <Select label="年度" value={year} onChange={setYear} options={["2026年度", "2025年度"]} />
          <Select label="学期" value={term} onChange={setTerm} options={["1学期", "2学期", "3学期"]} />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <h2 className="text-[14px] font-bold text-navy">学期の集計情報</h2>
          <Badge tone="gray" className="!bg-[#e4edf3] !text-sub">
            参考表示
          </Badge>
        </div>
        <div className="mt-2 flex gap-2.5">
          <Stat label="授業数" value={`${s.total}回`} />
          <Stat label="出席数" value={`${s.attended}回`} />
          <Stat label="出席率" value={`${s.rate}%`} />
        </div>
        <p className="mt-2.5 text-[10px] text-sub2">
          履修単位 {s.credits.toFixed(1)}　・　2026年度GPA 1.30
        </p>
        <Link href="/attendance-log" className="mt-2 flex h-11 items-center justify-between rounded-card border border-line bg-white px-3 text-[13px] font-bold text-navy">
          <span className="flex items-center gap-2">
            <ListChecks size={18} className="text-sky" />
            今日・昨日の出欠ログ
          </span>
          <ChevronRight size={16} />
        </Link>
      </section>

      <section className="card mx-6 px-4 pb-4 pt-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-navy">履修科目</h2>
          <div className="flex rounded-full bg-[#eef3f8] p-0.5" role="tablist">
            {(
              [
                ["list", "一覧"],
                ["timetable", "時間割"],
              ] as const
            ).map(([v, l]) => (
              <button
                key={v}
                type="button"
                role="tab"
                aria-selected={view === v}
                onClick={() => setView(v)}
                className={cx("h-9 min-w-[62px] rounded-full text-[12px] font-bold", view === v ? "bg-[#dbeaf8] text-navy shadow-sm" : "text-sub2")}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <input value={kw} onChange={(e) => setKw(e.target.value)} placeholder="科目名を検索" aria-label="科目名を検索" className="input mt-3 h-11 text-[13px]" />
        <div className="mt-2.5 flex gap-2 overflow-x-auto no-scrollbar">
          <Chip active={filter === "all"} onClick={() => setFilter("all")}>すべて</Chip>
          <Chip active={filter === "absent"} onClick={() => setFilter("absent")}>欠席あり</Chip>
          <Chip active={filter === "zero"} onClick={() => setFilter("zero")}>欠席0回</Chip>
        </div>
        <p className="mt-2 text-[10px] text-sub2">表示：{list.length}科目</p>

        {list.length === 0 && <Empty>該当する科目はありません</Empty>}

        {view === "list" ? (
          <ul className="mt-2 space-y-2.5">
            {list.map((c) => (
              <li key={c.id}>
                <Link href={`/grades/${c.id}`} className="block rounded-card border border-line bg-white p-2.5 active:opacity-80">
                  <div className="flex items-start gap-2">
                    <span className="flex size-[30px] shrink-0 items-center justify-center rounded-md bg-[#dbeaf8] text-sky">
                      <BookOpen size={16} />
                    </span>
                    <span className="flex-1 text-[14px] font-bold leading-[22px] text-navy">{c.name}</span>
                    <ChevronRight size={14} className="mt-1 text-navy" />
                  </div>
                  <p className="ml-9 mt-0.5 text-[11px] text-sub2">
                    講師：{c.teacher} ・ {c.credits}単位
                  </p>
                  <div className="mt-2 flex gap-2">
                    <Mini label="授業数" value={`${c.totalClasses}回`} />
                    <Mini label="欠席数" value={`${c.absences}回`} />
                    <Mini label="成績評価" value={c.grade ?? "未評価"} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-3 overflow-x-auto no-scrollbar">
            <table className="w-full min-w-[300px] border-separate border-spacing-1 text-center text-[9px] font-bold text-navy">
              <thead>
                <tr className="text-[12px]">
                  <th />
                  {DAYS.map((d) => (
                    <th key={d}>{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PERIODS.map((p) => (
                  <tr key={p.no}>
                    <th className="w-9 text-[11px]">{p.no}限</th>
                    {DAYS.map((d) => {
                      const c = list.find((x) => x.day === d && x.periods.includes(p.no));
                      return (
                        <td key={d} className={cx("h-[52px] rounded-lg p-0.5 align-middle", c ? "bg-cell" : "bg-[#eef6fc]")}>
                          {c ? (
                            <Link href={`/grades/${c.id}`} className="line-clamp-3 break-all leading-[11px]">
                              {c.name}
                            </Link>
                          ) : null}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
