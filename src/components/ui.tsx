"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, X } from "lucide-react";
import type { ReactNode } from "react";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

/** 小さなラベル(バッジ) */
const TONES = {
  blue: "bg-[#d7ecf8] text-link",
  red: "bg-[#fde8e8] text-[#b42318]",
  green: "bg-[#dcf5e7] text-[#1a7f4b]",
  orange: "bg-[#fdeadc] text-[#c2570c]",
  gray: "bg-[#e8edf3] text-sub2",
} as const;
export type Tone = keyof typeof TONES;

export function Badge({ tone = "blue", children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span className={cx("inline-flex h-[19px] items-center rounded-full px-2 text-[11px] font-bold leading-none", TONES[tone], className)}>
      {children}
    </span>
  );
}

/** 画面タイトル(戻るボタン付き) */
export function BackTitle({ title, href }: { title: string; href?: string }) {
  const router = useRouter();
  const inner = (
    <>
      <ArrowLeft size={22} strokeWidth={2.4} />
      <span className="sr-only">戻る</span>
    </>
  );
  const cls = "flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-white shadow-card active:opacity-80";
  return (
    <div className="flex items-center gap-3 px-6">
      {href ? (
        <Link href={href} className={cls}>
          {inner}
        </Link>
      ) : (
        <button type="button" onClick={() => router.back()} className={cls}>
          {inner}
        </button>
      )}
      <h1 className="text-[18px] font-bold leading-tight text-navy">{title}</h1>
    </div>
  );
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="px-6 text-[24px] font-bold leading-[35px] text-navy">{children}</h1>;
}

/** 2〜3分割のタブ(時間割/カレンダー、今日/昨日 など) */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  className,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange?: (v: T) => void;
  className?: string;
}) {
  return (
    <div className={cx("flex h-11 rounded-full bg-[#d6ebf8]", className)} role="tablist">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={o.value === value}
          onClick={() => onChange?.(o.value)}
          className={cx(
            "flex-1 rounded-full text-[14px] font-bold transition-colors",
            o.value === value ? "bg-navy text-white" : "text-navy",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** フィルタ用チップ */
export function Chip({ active, children, onClick }: { active?: boolean; children: ReactNode; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        "h-11 shrink-0 rounded-full border px-4 text-[13px] font-bold transition-colors",
        active ? "border-navy bg-navy text-white" : "border-line bg-white text-navy",
      )}
    >
      {children}
    </button>
  );
}

/** 下から出るシート(モーダル) */
export function Sheet({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" aria-label="閉じる" onClick={onClose} className="absolute inset-0 bg-navy/40" />
      <div className="relative max-h-[85dvh] w-full max-w-[402px] overflow-y-auto rounded-t-[24px] bg-white px-6 pb-8 pt-5 shadow-sheet">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-navy">{title}</h2>
          <button type="button" onClick={onClose} className="flex size-9 items-center justify-center rounded-full bg-tint text-navy" aria-label="閉じる">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="py-6 text-center text-[13px] text-sub">{children}</p>;
}
