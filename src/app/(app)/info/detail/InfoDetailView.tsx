"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Badge, BackTitle, Segmented, cx, type Tone } from "@/components/ui";
import { PERIODS, jaMonthDay, md } from "@/lib/date";
import type { Classroom, Exam, Notice } from "@/lib/types";

type Tab = "notices" | "exams" | "rooms";

const CATEGORY_TONE: Record<string, Tone> = { 重要: "red", 施設: "blue", 学校行事: "blue", 手続き: "blue" };

function Accordion({ notices }: { notices: Notice[] }) {
  const [openId, setOpenId] = useState<string | null>(notices.find((n) => n.important)?.id ?? null);
  return (
    <ul className="space-y-3">
      {notices.map((n) => {
        const open = openId === n.id;
        return (
          <li key={n.id} className="card overflow-hidden">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : n.id)}
              className="flex w-full items-start justify-between gap-2 px-3.5 py-2.5 text-left"
            >
              <span>
                <span className="flex items-center gap-2">
                  <Badge tone={n.important ? "red" : (CATEGORY_TONE[n.category] ?? "blue")}>{n.important ? "重要" : n.category}</Badge>
                  <span className="text-[12px] text-sub2">{md(n.date)}</span>
                </span>
                <span className="mt-1 block text-[16px] font-bold leading-6 text-navy">{n.title}</span>
              </span>
              <ChevronDown size={20} className={cx("mt-6 shrink-0 text-navy transition-transform", open && "rotate-180")} />
            </button>
            {open && (
              <div className="border-t border-divider px-3.5 pb-3.5 pt-3">
                <p className="whitespace-pre-line text-[13px] leading-[21px] text-navy">{n.body}</p>
                <button
                  type="button"
                  onClick={() => setOpenId(null)}
                  className="mt-3.5 flex h-11 w-full items-center justify-center gap-1.5 rounded-full border border-line bg-[#eef6fc] text-[13px] font-bold text-navy"
                >
                  たたむ <ChevronDown size={14} className="rotate-180" />
                </button>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Exams({ exams, today }: { exams: Exam[]; today: string }) {
  return (
    <ul className="space-y-3">
      {exams.map((e) => (
        <li key={e.id} className="card p-3.5">
          <div className="flex items-center gap-2">
            <Badge tone={e.date >= today ? "orange" : "gray"}>{jaMonthDay(e.date)}</Badge>
            <span className="text-[12px] text-sub2">
              {e.period}限 {PERIODS[e.period - 1].start}〜／{e.room}
            </span>
          </div>
          <p className="mt-1.5 text-[16px] font-bold leading-6 text-navy">{e.courseName}</p>
          <p className="mt-1 text-[13px] text-navy">
            <span className="mr-1.5 text-sub2">持ち込み:</span>
            <span className="font-bold">{e.allowed}</span>
          </p>
          {e.note && <p className="mt-0.5 text-[12px] text-sub2">{e.note}</p>}
        </li>
      ))}
    </ul>
  );
}

function Rooms({ classrooms }: { classrooms: Classroom[] }) {
  return (
    <section className="card p-3.5">
      <h2 className="text-[14px] font-bold text-navy">本日の教室使用状況</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[300px] border-separate border-spacing-1 text-center text-[11px]">
          <thead>
            <tr className="text-sub2">
              <th className="w-[70px] text-left font-medium">教室</th>
              {PERIODS.map((p) => (
                <th key={p.no} className="font-medium">
                  {p.no}限
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {classrooms.map((r) => (
              <tr key={r.id}>
                <th className="text-left text-[12px] font-bold text-navy">{r.name}</th>
                {r.slots.map((s, i) => (
                  <td key={i} className={cx("h-9 rounded-md font-bold", s === "class" ? "bg-[#fde8e8] text-[#b42318]" : "bg-[#dcf5e7] text-[#1a7f4b]")}>
                    {s === "class" ? "授業" : "空き"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[11px] text-sub">「空き」の教室は自習に使えます。</p>
    </section>
  );
}

export function InfoDetailView({
  notices,
  exams,
  classrooms,
  today,
}: {
  notices: Notice[];
  exams: Exam[];
  classrooms: Classroom[];
  today: string;
}) {
  const params = useSearchParams();
  const initial = (params.get("tab") as Tab) || "notices";
  const [tab, setTab] = useState<Tab>(["notices", "exams", "rooms"].includes(initial) ? initial : "notices");

  return (
    <div className="space-y-3">
      <BackTitle title="学校情報・お知らせ詳細" href="/info" />
      <div className="px-6">
        <Segmented<Tab>
          value={tab}
          onChange={setTab}
          options={[
            { value: "notices", label: "お知らせ" },
            { value: "exams", label: "試験情報" },
            { value: "rooms", label: "教室状況" },
          ]}
        />
      </div>
      <div className="px-6">
        {tab === "notices" && <Accordion notices={notices} />}
        {tab === "exams" && <Exams exams={exams} today={today} />}
        {tab === "rooms" && <Rooms classrooms={classrooms} />}
      </div>
    </div>
  );
}
