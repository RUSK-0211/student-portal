"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpDown, Clock, Pencil, Plus, Search } from "lucide-react";
import { Badge, BackTitle, Chip, Empty } from "@/components/ui";
import { diffDays, remainLabel, shortDate } from "@/lib/date";
import { useAssignments } from "@/lib/useAssignments";
import type { Assignment } from "@/lib/types";

type Filter = "all" | "todo" | "soon" | "school";

export function AssignmentsView({ base, today }: { base: Assignment[]; today: string }) {
  const { assignments } = useAssignments(base);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [asc, setAsc] = useState(true);

  const priority = useMemo(
    () => assignments.filter((a) => !a.submitted && diffDays(today, a.due) >= 0).slice(0, 2),
    [assignments, today],
  );

  const list = useMemo(() => {
    const kw = q.trim().toLowerCase();
    const res = assignments.filter((a) => {
      if (kw && !`${a.title}${a.subject}`.toLowerCase().includes(kw)) return false;
      if (filter === "todo") return !a.submitted;
      if (filter === "soon") return !a.submitted && diffDays(today, a.due) >= 0 && diffDays(today, a.due) <= 7;
      if (filter === "school") return a.source === "school";
      return true;
    });
    return asc ? res : [...res].reverse();
  }, [assignments, q, filter, asc, today]);

  return (
    <div className="space-y-3 pb-16">
      <BackTitle title="課題一覧" href="/info" />

      <section className="card mx-6 px-3 py-3">
        <div className="flex items-center gap-1.5">
          <Clock size={20} className="text-[#b42318]" />
          <h2 className="text-[15px] font-bold text-navy">優先課題</h2>
          <span className="ml-1 text-[11px] text-sub2">未提出・期限が近い順</span>
        </div>
        {priority.length === 0 ? (
          <p className="py-2 pl-1 text-[13px] text-sub2">期限が近い未提出の課題はありません</p>
        ) : (
          <ul className="mt-2 space-y-1.5 pl-1">
            {priority.map((a) => (
              <li key={a.id} className="flex items-center justify-between text-[14px] font-bold text-navy">
                <span>{a.title}</span>
                <Badge tone="red" className="min-w-16 justify-center">
                  {remainLabel(today, a.due)}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="flex gap-2 px-6">
        <label className="relative flex-1">
          <span className="sr-only">課題名・科目名で検索</span>
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="課題名・科目名で検索" className="input h-11 pl-10 text-[13px]" />
        </label>
        <button
          type="button"
          onClick={() => setAsc((v) => !v)}
          aria-label={asc ? "期限が遠い順に並び替え" : "期限が近い順に並び替え"}
          className="flex size-11 shrink-0 items-center justify-center rounded-card border border-line bg-white text-navy"
        >
          <ArrowUpDown size={18} />
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto px-6 no-scrollbar">
        <Chip active={filter === "all"} onClick={() => setFilter("all")}>すべて</Chip>
        <Chip active={filter === "todo"} onClick={() => setFilter("todo")}>未提出</Chip>
        <Chip active={filter === "soon"} onClick={() => setFilter("soon")}>期限が近い</Chip>
        <Chip active={filter === "school"} onClick={() => setFilter("school")}>学校から</Chip>
      </div>

      <h2 className="px-6 text-[14px] font-bold text-navy">課題一覧</h2>
      {list.length === 0 && <Empty>該当する課題はありません</Empty>}
      <ul className="space-y-1 px-6">
        {list.map((a) => (
          <li key={a.id} className="card relative px-3 py-2">
            <div className="flex gap-1.5">
              <Badge tone="blue">{a.source === "school" ? "学校から" : "自分で設定"}</Badge>
              <Badge tone={a.submitted ? "green" : "red"}>{a.submitted ? "提出済" : "未提出"}</Badge>
            </div>
            <p className="mt-1 text-[16px] font-bold leading-[21px] text-navy">{a.title}</p>
            <p className="mt-0.5 pr-14 text-[11px] leading-[17px] text-sub2">
              科目：{a.subject || "—"}　／　期限：{shortDate(a.due)}
            </p>
            {a.comment && <p className="pr-14 text-[11px] leading-[17px] text-sub2">コメント：{a.comment}</p>}
            <Link
              href={`/assignments/edit?id=${encodeURIComponent(a.id)}`}
              aria-label={`${a.title}を編集`}
              className="absolute right-2 top-2 flex size-11 items-center justify-center rounded-lg bg-[#eef6fc] text-navy"
            >
              <Pencil size={18} />
            </Link>
          </li>
        ))}
      </ul>

      <div className="pointer-events-none fixed bottom-[104px] left-1/2 z-30 flex w-full max-w-[402px] -translate-x-1/2 justify-end px-6">
        <Link href="/assignments/edit" className="btn-primary pointer-events-auto h-12 gap-2 px-5 text-[15px]">
          <Plus size={22} />
          課題登録
        </Link>
      </div>
    </div>
  );
}
