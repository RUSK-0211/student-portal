"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Badge, PageTitle, Segmented, Sheet, Empty, cx } from "@/components/ui";
import { slashDate } from "@/lib/date";
import { useLocalState } from "@/lib/useLocalState";
import type { Survey } from "@/lib/types";

type Filter = "all" | "done" | "todo";
type Answer = { rating: number; comment: string };

export function SurveysView({ surveys }: { surveys: Survey[] }) {
  const [answers, setAnswers] = useLocalState<Record<string, Answer>>("portal.surveys.v1", {});
  const [filter, setFilter] = useState<Filter>("all");
  const [kw, setKw] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [target, setTarget] = useState<Survey | null>(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const doneCount = surveys.filter((s) => answers[s.id]).length;
  const pct = surveys.length ? (doneCount / surveys.length) * 100 : 0;

  const list = surveys.filter((s) => {
    const done = !!answers[s.id];
    if (filter === "done" && !done) return false;
    if (filter === "todo" && done) return false;
    const k = kw.trim();
    return !k || `${s.courseName}${s.teacher}`.includes(k);
  });

  const open = (s: Survey) => {
    setTarget(s);
    setRating(answers[s.id]?.rating ?? 0);
    setComment(answers[s.id]?.comment ?? "");
  };

  const save = () => {
    if (!target || rating === 0) return;
    setAnswers({ ...answers, [target.id]: { rating, comment } });
    setTarget(null);
  };

  return (
    <div className="space-y-3">
      <PageTitle>授業アンケート</PageTitle>

      <section className="card mx-6 px-4 pb-6 pt-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[16px] font-bold text-navy">回答状況</h2>
          <p className="text-[12px] text-sub">
            <span className="mr-1 text-[16px] font-bold text-navy">{doneCount}</span>/ {surveys.length} 件回答済
          </p>
        </div>
        <div className="mt-6 h-2 overflow-hidden rounded-full bg-divider" role="progressbar" aria-valuenow={doneCount} aria-valuemin={0} aria-valuemax={surveys.length}>
          <div className="h-full rounded-full bg-navy transition-all" style={{ width: `${pct}%` }} />
        </div>
      </section>

      <div className="flex gap-3 px-6">
        <Segmented<Filter>
          className="flex-1"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "すべて" },
            { value: "done", label: "回答済" },
            { value: "todo", label: "未回答" },
          ]}
        />
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="flex h-11 shrink-0 items-center gap-1.5 rounded-card border border-line bg-white px-3 text-[12px] font-bold text-navy"
        >
          <SlidersHorizontal size={18} />
          検索条件
        </button>
      </div>

      <h2 className="px-6 pt-1 text-[20px] font-bold text-navy">アンケート一覧</h2>
      {list.length === 0 && <Empty>該当するアンケートはありません</Empty>}
      <ul className="space-y-3 px-6">
        {list.map((s) => {
          const done = !!answers[s.id];
          return (
            <li key={s.id} className="card flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="text-[12px] text-sub2">期限 {slashDate(s.due).slice(5)}</p>
                <p className="text-[16px] font-bold leading-6 text-navy">{s.courseName}</p>
                <p className="text-[12px] text-sub2">講師名：{s.teacher}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1.5">
                <Badge tone={done ? "green" : "red"}>{done ? "回答済" : "未回答"}</Badge>
                <button
                  type="button"
                  onClick={() => open(s)}
                  className="h-11 rounded-full border border-line bg-[#eef6fc] px-5 text-[13px] font-bold text-navy"
                >
                  {done ? "編集する" : "回答する"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <Sheet open={searchOpen} title="検索条件" onClose={() => setSearchOpen(false)}>
        <label className="text-[14px] font-bold text-navy" htmlFor="kw">
          科目名・講師名
        </label>
        <input id="kw" value={kw} onChange={(e) => setKw(e.target.value)} placeholder="例：データベース" className="input mt-1 h-12" />
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" onClick={() => setKw("")} className="btn-outline h-12 text-[14px]">
            クリア
          </button>
          <button type="button" onClick={() => setSearchOpen(false)} className="btn-primary h-12 text-[14px]">
            この条件で表示
          </button>
        </div>
      </Sheet>

      <Sheet open={!!target} title={target?.courseName ?? ""} onClose={() => setTarget(null)}>
        <p className="text-[13px] font-bold text-navy">授業の満足度</p>
        <div className="mt-2 flex gap-2" role="radiogroup" aria-label="満足度">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              onClick={() => setRating(n)}
              className={cx("size-11 rounded-full border text-[16px] font-bold", rating === n ? "border-navy bg-navy text-white" : "border-line bg-white text-navy")}
            >
              {n}
            </button>
          ))}
        </div>
        <label htmlFor="sv-comment" className="mt-4 block text-[13px] font-bold text-navy">
          コメント(任意)
        </label>
        <textarea id="sv-comment" rows={4} value={comment} onChange={(e) => setComment(e.target.value)} className="input mt-1 resize-none py-2.5" placeholder="授業の良かった点・改善してほしい点" />
        <button type="button" onClick={save} disabled={rating === 0} className="btn-primary mt-5 h-12 w-full text-[15px] disabled:opacity-50">
          回答を保存する
        </button>
      </Sheet>
    </div>
  );
}
