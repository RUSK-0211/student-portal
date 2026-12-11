"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, RotateCcw, Search } from "lucide-react";
import { Badge, Empty, Sheet, cx, type Tone } from "@/components/ui";
import { slashDate } from "@/lib/date";
import { useLocalState } from "@/lib/useLocalState";
import type { Application, ApplicationStatus } from "@/lib/types";

const STATUS: Record<ApplicationStatus, { label: string; tone: Tone }> = {
  approved: { label: "承認済", tone: "blue" },
  pending: { label: "未認証", tone: "orange" },
  rejected: { label: "却下", tone: "red" },
  canceled: { label: "キャンセル", tone: "gray" },
};

const FILTERS: { value: "all" | ApplicationStatus; label: string }[] = [
  { value: "all", label: "すべて" },
  { value: "pending", label: "未認証" },
  { value: "approved", label: "承認済" },
  { value: "rejected", label: "却下" },
  { value: "canceled", label: "キャンセル" },
];

const TYPES = ["公欠届", "欠席届", "再試験願", "証明書発行", "住所変更届", "通学定期申請", "その他"];
const PAGE_SIZE = 4;

type Store = { created: Application[]; canceled: string[] };

export function ApplicationsView({ base, today }: { base: Application[]; today: string }) {
  const [store, setStore] = useLocalState<Store>("portal.applications.v1", { created: [], canceled: [] });
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | ApplicationStatus>("all");
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState<Application | null>(null);
  const [creating, setCreating] = useState(false);
  const [type, setType] = useState(TYPES[0]);
  const [reason, setReason] = useState("");

  const all = useMemo(
    () =>
      [...store.created, ...base]
        .map((a) => (store.canceled.includes(a.id) ? { ...a, status: "canceled" as const } : a))
        .sort((a, b) => b.date.localeCompare(a.date)),
    [base, store],
  );

  const filtered = all.filter((a) => (filter === "all" || a.status === filter) && (!q.trim() || a.title.includes(q.trim())));
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const cur = Math.min(page, pages);
  const rows = filtered.slice((cur - 1) * PAGE_SIZE, cur * PAGE_SIZE);

  const reset = () => {
    setQ("");
    setFilter("all");
    setPage(1);
  };

  const submitNew = () => {
    const item: Application = { id: `local-${Date.now()}`, title: type, date: today, status: "pending", reason: reason.trim() };
    setStore({ ...store, created: [item, ...store.created] });
    setCreating(false);
    setReason("");
    setPage(1);
  };

  return (
    <div className="space-y-3">
      <h1 className="px-6 text-[24px] font-bold leading-9 text-navy">各種申請</h1>

      <section className="card mx-6 px-4 pb-3 pt-3">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-1.5 text-[15px] font-bold text-navy">
            <Search size={16} />
            検索・絞り込み
          </h2>
          <button type="button" onClick={reset} className="flex h-11 items-center gap-1 text-[12px] font-bold text-link">
            <RotateCcw size={13} />
            リセット
          </button>
        </div>
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
          aria-label="申請名で検索"
          placeholder="申請名で検索（例：公欠届）"
          className="input -mt-1 h-11 text-[13px]"
        />
        <div className="no-scrollbar -mx-1 mt-2.5 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => {
                setFilter(f.value);
                setPage(1);
              }}
              className={cx(
                "h-[38px] shrink-0 rounded-full border px-3.5 text-[12px] font-bold",
                filter === f.value ? "border-navy bg-navy text-white" : "border-line bg-white text-navy",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      <div className="px-6">
        <button type="button" onClick={() => setCreating(true)} className="btn-primary h-[46px] w-full gap-1.5 text-[16px]">
          <Plus size={18} />
          新規申請
        </button>
      </div>

      <section className="card mx-6 px-3.5 pb-4 pt-3">
        <h2 className="text-[15px] font-bold text-navy">申請一覧</h2>
        {rows.length === 0 && <Empty>該当する申請はありません</Empty>}
        <ul className="mt-2 space-y-1">
          {rows.map((a) => (
            <li key={a.id}>
              <button
                type="button"
                onClick={() => setDetail(a)}
                className="flex h-[60px] w-full items-center rounded-lg border border-[#b6d4e4] bg-white px-3 text-left"
              >
                <span className="flex-1">
                  <span className="block text-[15px] font-bold leading-5 text-navy">{a.title}</span>
                  <span className="mt-0.5 flex items-center gap-2 text-[12px] text-sub2">
                    {slashDate(a.date)}
                    <Badge tone={STATUS[a.status].tone}>{STATUS[a.status].label}</Badge>
                  </span>
                </span>
                <span className="mr-2 text-[11px] font-bold text-link">詳細を見る</span>
                <ChevronRight size={18} className="text-navy" />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-center gap-6">
          <button
            type="button"
            aria-label="前のページ"
            disabled={cur <= 1}
            onClick={() => setPage(cur - 1)}
            className="flex size-11 items-center justify-center rounded-full border border-line bg-[#eef6fc] text-navy disabled:opacity-40"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="text-[13px] font-bold text-navy">
            {cur}/{pages}
          </span>
          <button
            type="button"
            aria-label="次のページ"
            disabled={cur >= pages}
            onClick={() => setPage(cur + 1)}
            className="flex size-11 items-center justify-center rounded-full border border-line bg-[#eef6fc] text-navy disabled:opacity-40"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      <Sheet open={creating} title="新規申請" onClose={() => setCreating(false)}>
        <label htmlFor="type" className="text-[14px] font-bold text-navy">
          申請の種類
        </label>
        <select id="type" value={type} onChange={(e) => setType(e.target.value)} className="input mt-1 h-12">
          {TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <label htmlFor="reason" className="mt-4 block text-[14px] font-bold text-navy">
          理由・内容
        </label>
        <textarea id="reason" rows={4} value={reason} onChange={(e) => setReason(e.target.value)} className="input mt-1 resize-none py-2.5" placeholder="申請の理由を入力" />
        <button type="button" onClick={submitNew} className="btn-primary mt-5 h-12 w-full text-[15px]">
          申請する
        </button>
      </Sheet>

      <Sheet open={!!detail} title={detail?.title ?? ""} onClose={() => setDetail(null)}>
        {detail && (
          <div className="space-y-3 text-[14px] text-navy">
            <div className="flex items-center gap-2">
              <Badge tone={STATUS[detail.status].tone}>{STATUS[detail.status].label}</Badge>
              <span className="text-[12px] text-sub2">申請日 {slashDate(detail.date)}</span>
            </div>
            <p className="rounded-card bg-tint p-3 leading-6">{detail.reason || "（理由の記載なし）"}</p>
            {detail.status === "pending" && (
              <button
                type="button"
                onClick={() => {
                  setStore({ ...store, canceled: [...store.canceled, detail.id] });
                  setDetail(null);
                }}
                className="btn-outline h-12 w-full text-[14px]"
              >
                この申請を取り消す
              </button>
            )}
          </div>
        )}
      </Sheet>
    </div>
  );
}
