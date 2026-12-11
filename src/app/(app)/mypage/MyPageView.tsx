"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Bell, ChevronRight, IdCard, LockKeyhole, UserRound } from "lucide-react";
import { logout } from "@/app/actions";
import { Sheet, cx } from "@/components/ui";
import { useLocalState } from "@/lib/useLocalState";
import type { Me } from "@/lib/types";

type Notify = { assignmentDays: number[]; examDays: number[]; importantPush: boolean };
const DEFAULT_NOTIFY: Notify = { assignmentDays: [1, 3], examDays: [1, 7], importantPush: true };
const DAY_CHOICES = [0, 1, 2, 3, 5, 7];

function DayPicker({ label, value, onChange }: { label: string; value: number[]; onChange: (v: number[]) => void }) {
  return (
    <div className="mb-5">
      <p className="mb-2 text-[14px] font-bold text-navy">{label}</p>
      <div className="flex flex-wrap gap-2">
        {DAY_CHOICES.map((n) => {
          const on = value.includes(n);
          return (
            <button
              key={n}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(on ? value.filter((x) => x !== n) : [...value, n].sort((a, b) => a - b))}
              className={cx(
                "h-10 rounded-full border px-4 text-[13px] font-bold",
                on ? "border-navy bg-navy text-white" : "border-line bg-white text-navy",
              )}
            >
              {n === 0 ? "当日" : `${n}日前`}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function MyPageView({ me }: { me: Me }) {
  const router = useRouter();
  const [sheet, setSheet] = useState<null | "id" | "notify" | "password">(null);
  const [notify, setNotify] = useLocalState<Notify>("portal.notify.v1", DEFAULT_NOTIFY);

  return (
    <div className="px-6">
      <div className="flex h-[78px] items-start justify-between">
        <div className="pt-1">
          <h1 className="text-[25px] font-bold leading-[35px] text-navy">MyPage</h1>
          <p className="text-[11px] leading-4 text-sub2">マイページ</p>
        </div>
        <button
          type="button"
          onClick={() => router.back()}
          className="flex size-14 flex-col items-center justify-center gap-px rounded-full bg-accent text-white shadow-card active:opacity-80"
        >
          <ArrowLeft size={20} strokeWidth={2.6} />
          <span className="text-[10px] font-bold text-navy">戻る</span>
        </button>
      </div>

      <section className="card mt-2 space-y-[18px] p-5">
        <div className="flex items-center gap-3">
          <span className="flex size-[46px] items-center justify-center rounded-full bg-tint text-sky">
            <UserRound size={26} />
          </span>
          <div>
            <p className="text-[16px] font-bold leading-tight text-navy">学生情報</p>
            <p className="mt-[3px] text-[10px] text-sub">登録されているアカウント情報</p>
          </div>
        </div>
        <hr className="border-divider" />
        <dl className="space-y-3">
          {[
            ["学校名", me.school],
            ["氏名", me.name],
            ["学籍番号", me.studentNo],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center gap-[18px]">
              <dt className="w-16 shrink-0 text-[12px] text-sub">{k}</dt>
              <dd className="min-w-0 flex-1 text-[15px] font-medium text-navy">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <button type="button" onClick={() => setSheet("id")} className="card mt-[22px] flex w-full items-center gap-[17px] p-5 text-left active:opacity-80">
        <span className="flex size-[54px] shrink-0 items-center justify-center rounded-lg bg-tint text-sky">
          <IdCard size={34} strokeWidth={1.6} />
        </span>
        <span className="flex-1">
          <span className="block text-[17px] font-bold text-navy">学生証</span>
          <span className="mt-1.5 block text-[11px] text-sub">デジタル学生証を表示</span>
        </span>
        <ChevronRight size={20} className="text-sky" />
      </button>

      <h2 className="mb-2.5 mt-[21px] text-[12px] font-bold text-navy">アカウント設定</h2>
      <div className="card overflow-hidden">
        <button type="button" onClick={() => setSheet("notify")} className="flex w-full items-center gap-3.5 px-[18px] py-4 text-left active:bg-tint">
          <Bell size={24} className="text-sky" />
          <span className="flex-1">
            <span className="block text-[15px] font-bold text-navy">通知設定</span>
            <span className="mt-1 block text-[10px] text-sub">お知らせの受け取り方を変更</span>
          </span>
          <ChevronRight size={16} className="text-navy" />
        </button>
        <button type="button" onClick={() => setSheet("password")} className="flex w-full items-center gap-3.5 border-t border-divider px-[18px] py-4 text-left active:bg-tint">
          <LockKeyhole size={24} className="text-sky" />
          <span className="flex-1">
            <span className="block text-[15px] font-bold text-navy">パスワード再設定</span>
            <span className="mt-1 block text-[10px] text-sub">ログインパスワードを変更</span>
          </span>
          <ChevronRight size={16} className="text-navy" />
        </button>
      </div>

      <form action={logout} className="mt-[21px]">
        <button type="submit" className="btn-outline h-[46px] w-full text-[14px]">
          ログアウト
        </button>
      </form>

      <Sheet open={sheet === "id"} title="デジタル学生証" onClose={() => setSheet(null)}>
        <div className="rounded-card bg-navy p-5 text-white">
          <p className="text-[12px] opacity-80">{me.school}</p>
          <p className="mt-1 text-[11px] opacity-60">{me.department}</p>
          <p className="mt-6 text-[22px] font-bold">{me.name}</p>
          <p className="mt-1 text-[14px] tracking-widest">{me.studentNo}</p>
          <p className="mt-6 text-[10px] opacity-60">※ プロトタイプ表示です</p>
        </div>
      </Sheet>

      <Sheet open={sheet === "notify"} title="通知タイミング" onClose={() => setSheet(null)}>
        <DayPicker label="課題の期限(何日前に通知)" value={notify.assignmentDays} onChange={(v) => setNotify({ ...notify, assignmentDays: v })} />
        <DayPicker label="試験日程(何日前に通知)" value={notify.examDays} onChange={(v) => setNotify({ ...notify, examDays: v })} />
        <label className="flex items-center justify-between rounded-card border border-line px-4 py-3 text-[14px] font-bold text-navy">
          重要なお知らせを即時通知
          <input
            type="checkbox"
            checked={notify.importantPush}
            onChange={(e) => setNotify({ ...notify, importantPush: e.target.checked })}
            className="size-5 accent-[#1c2a54]"
          />
        </label>
        <p className="mt-3 text-[11px] text-sub">設定はこの端末に自動保存されます。</p>
      </Sheet>

      <Sheet open={sheet === "password"} title="パスワード再設定" onClose={() => setSheet(null)}>
        <p className="text-[14px] leading-6 text-navy">パスワードの再設定は、プロトタイプ(Phase 1)では未実装です。本実装では学校のアカウント管理と連携して再設定メールを送信します。</p>
      </Sheet>
    </div>
  );
}
