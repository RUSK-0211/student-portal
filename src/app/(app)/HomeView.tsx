"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell, ChevronDown, ClipboardList, FileText, UserRoundPen } from "lucide-react";
import { PERIODS, diffDays, remainLabel } from "@/lib/date";
import { slotsForDate } from "@/lib/schedule";
import { useAssignments } from "@/lib/useAssignments";
import type { Assignment, Course, Notice } from "@/lib/types";
import { cx } from "@/components/ui";

type Props = { today: string; courses: Course[]; notices: Notice[]; assignments: Assignment[] };

function Collapsible({
  title,
  icon,
  className,
  children,
  footer,
}: {
  title: string;
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);
  return (
    <section className={cx("card relative overflow-hidden px-5 pb-3 pt-4", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-2.5 text-left"
      >
        {icon && <span className="flex size-7 items-center justify-center">{icon}</span>}
        <h2 className="flex-1 text-[18px] font-bold leading-10 text-navy">{title}</h2>
        <ChevronDown size={22} className={cx("text-navy transition-transform", open ? "rotate-180" : "")} />
      </button>
      {open && (
        <div className="mt-1 border-t border-divider pt-2">
          {children}
          {footer}
        </div>
      )}
    </section>
  );
}

function SeeAll({ href }: { href: string }) {
  return (
    <div className="mt-2 text-right">
      <Link href={href} className="text-[11px] font-medium text-sky">
        すべて見る＞
      </Link>
    </div>
  );
}

export function HomeView({ today, courses, notices, assignments }: Props) {
  const { assignments: all } = useAssignments(assignments);
  const slots = slotsForDate(courses, today);
  const important = notices.filter((n) => n.important);
  const todo = all.filter((a) => !a.submitted && diffDays(today, a.due) >= 0).slice(0, 3);

  return (
    <div className="space-y-3 px-6">
      <Collapsible title="今日の時間割">
        <ul className="space-y-1.5 py-1">
          {slots.map(({ period, course }) => {
            const t = PERIODS[period - 1];
            return (
              <li key={period} className="flex items-center gap-2 text-black">
                <span className="w-[34px] shrink-0 text-[16px] font-bold">{period}限</span>
                <span className="w-[50px] shrink-0 text-[10px] font-medium leading-[11px]">
                  {course ? (
                    <>
                      {t.start}～
                      <br />
                      {t.end}
                    </>
                  ) : null}
                </span>
                <span className="min-w-0 flex-1 text-[11px] font-medium leading-[13px]">{course ? course.name : "なし"}</span>
                {course && (
                  <span className="shrink-0 rounded-full bg-pill px-2.5 py-1 text-[10px] font-bold text-navy shadow-[inset_0_2px_3px_rgba(0,0,0,0.2)]">
                    {course.room}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </Collapsible>

      <Collapsible
        title="重要なお知らせ"
        className="!bg-cream"
        icon={<Bell size={26} className="fill-accent text-accent" />}
        footer={<SeeAll href="/info/detail?tab=notices" />}
      >
        {important.length === 0 ? (
          <p className="py-3 pl-8 text-[14px] font-medium text-muted">現在はありません</p>
        ) : (
          <ul className="space-y-2 py-2">
            {important.map((n) => (
              <li key={n.id}>
                <Link href="/info/detail?tab=notices" className="flex items-center gap-2 text-[14px] font-bold text-navy">
                  <span className="rounded-full bg-[#fde8e8] px-2 py-0.5 text-[11px] text-[#b42318]">重要</span>
                  <span className="flex-1">{n.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Collapsible>

      <Collapsible
        title="課題の締め切り"
        icon={<FileText size={26} className="fill-sky text-sky" />}
        footer={<SeeAll href="/assignments" />}
      >
        {todo.length === 0 ? (
          <p className="py-3 pl-8 text-[14px] font-medium text-muted">未提出の課題はありません</p>
        ) : (
          <ul className="space-y-1 py-1">
            {todo.map((a) => {
              const left = remainLabel(today, a.due);
              const isToday = diffDays(today, a.due) === 0;
              return (
                <li key={a.id} className="flex items-center justify-between text-[14px] font-medium text-navy">
                  <span>・{a.title}</span>
                  <span className={isToday ? "" : "text-[13px]"}>
                    {isToday ? (
                      <>
                        <span className="text-[#ef4444]">今日</span>まで
                      </>
                    ) : (
                      left
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </Collapsible>

      <div className="grid grid-cols-2 gap-3 pt-1">
        <Link href="/applications" className="card flex h-[135px] flex-col items-center justify-center gap-2 active:opacity-80">
          <UserRoundPen size={52} strokeWidth={1.6} className="text-sky" />
          <span className="text-[18px] font-bold text-navy">各種申請</span>
        </Link>
        <Link href="/surveys" className="card flex h-[135px] flex-col items-center justify-center gap-2 active:opacity-80">
          <ClipboardList size={52} strokeWidth={1.6} className="text-sky" />
          <span className="text-[18px] font-bold text-navy">授業アンケート</span>
        </Link>
      </div>
    </div>
  );
}
