"use client";

import Link from "next/link";
import { Bell, CalendarDays, ChevronRight, DoorClosed, SquareCheckBig } from "lucide-react";
import { Badge, PageTitle } from "@/components/ui";
import { md } from "@/lib/date";
import { useAssignments } from "@/lib/useAssignments";
import type { Assignment, Notice } from "@/lib/types";

export function InfoView({ notices, assignments }: { notices: Notice[]; assignments: Assignment[] }) {
  const { assignments: all } = useAssignments(assignments);
  const latest = notices.find((n) => n.important) ?? notices[0];
  const unsubmitted = all.filter((a) => !a.submitted).length;

  const cards = [
    {
      href: "/info/detail?tab=notices",
      title: "お知らせ",
      Icon: Bell,
      headline: (
        <span className="flex items-center gap-2">
          {latest?.important && <Badge tone="red">重要</Badge>}
          <span>{latest?.title ?? "お知らせはありません"}</span>
        </span>
      ),
      sub: latest ? `${md(latest.date).replace(/^0/, "")} 更新` : "",
    },
    {
      href: "/info/detail?tab=exams",
      title: "試験情報",
      Icon: CalendarDays,
      headline: "後期試験の日程",
      sub: "試験日程と対象科目を確認",
    },
    {
      href: "/assignments",
      title: "課題管理",
      Icon: SquareCheckBig,
      headline: `未提出の課題 ${unsubmitted}件`,
      sub: "期限が近い課題を確認",
    },
    {
      href: "/info/detail?tab=rooms",
      title: "教室使用状況",
      Icon: DoorClosed,
      headline: "教室ごとの利用予定",
      sub: "授業・自習で使える教室を確認",
    },
  ];

  return (
    <div>
      <PageTitle>学校情報・お知らせ</PageTitle>
      <ul className="mt-3 space-y-3 px-6">
        {cards.map(({ href, title, Icon, headline, sub }) => (
          <li key={title}>
            <Link href={href} className="card relative block h-[124px] p-[14px] active:opacity-80">
              <span className="absolute left-[14px] top-[14px] flex size-10 items-center justify-center rounded-lg bg-[#dbeaf8] text-navy">
                <Icon size={20} />
              </span>
              <div className="pl-[52px]">
                <p className="pt-[3px] text-[16px] font-bold leading-[23px] text-navy">{title}</p>
                <div className="mt-2 text-[14px] font-bold leading-5 text-navy">{headline}</div>
                <p className="mt-3.5 text-[12px] leading-[18px] text-sub2">{sub}</p>
              </div>
              <ChevronRight size={18} strokeWidth={2.6} className="absolute right-[14px] top-[30px] text-navy" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
