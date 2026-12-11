"use client";

import { useState } from "react";
import { ChevronDown, NotebookPen } from "lucide-react";
import { Badge, BackTitle, cx, type Tone } from "@/components/ui";
import { PERIODS, slashDate } from "@/lib/date";
import { STATUS_LABEL } from "@/lib/schedule";
import { useLocalState } from "@/lib/useLocalState";
import type { AttendanceRecord, Course } from "@/lib/types";

const TONE: Record<AttendanceRecord["status"], Tone> = { present: "green", late: "orange", absent: "red" };

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-[#eef6fc] px-3 py-1.5">
      <p className="text-[10px] leading-[15px] text-sub2">{label}</p>
      <p className="text-[16px] font-bold leading-[21px] text-navy">{value}</p>
    </div>
  );
}

export function CourseDetailView({ course, records }: { course: Course; records: AttendanceRecord[] }) {
  const [all, setAll] = useState(false);
  const [memos, setMemos] = useLocalState<Record<string, string>>("portal.attendanceMemos.v1", {});
  const [draft, setDraft] = useState<string | null>(null);

  const attended = course.totalClasses - course.absences;
  const rate = Math.floor((attended / course.totalClasses) * 1000) / 10;
  const shown = all ? records : records.slice(0, 5);
  const saved = memos[course.id] ?? "";
  const text = draft ?? saved;
  const first = PERIODS[course.periods[0] - 1];
  const last = PERIODS[course.periods[course.periods.length - 1] - 1];

  return (
    <div className="space-y-4">
      <BackTitle title="科目別の出欠詳細" href="/grades" />

      <section className="card mx-6 px-4 pb-5 pt-3.5">
        <p className="text-[10px] text-sub2">2026年度・2学期 / 科目詳細</p>
        <h2 className="mt-2 text-[18px] font-bold leading-6 text-navy">{course.name}</h2>
        <p className="mt-0.5 text-[15px] font-bold leading-[21px] text-navy">
          {course.day}曜日 {course.periods.join("・")}限
        </p>
        <p className="mt-1 text-[12px] text-sub2">
          講師：{course.teacher} ・ {course.credits}単位（{first.start}〜{last.end}／{course.room}）
        </p>
        <hr className="my-3 border-divider" />
        <div className="grid grid-cols-2 gap-2">
          <Info label="授業数" value={`${course.totalClasses}回`} />
          <Info label="出席数" value={`${attended}回`} />
          <Info label="欠席数" value={`${course.absences}回`} />
          <Info label="出席率" value={`${rate.toFixed(1)}%`} />
          <Info label="成績評価" value={course.grade ?? "未評価"} />
        </div>
      </section>

      <section className="card mx-6 px-4 pb-3 pt-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-navy">出欠履歴</h2>
          <Badge tone="gray" className="!bg-[#e4edf3] !text-sub">
            全{records.length}件
          </Badge>
        </div>
        <ul className="mt-2 divide-y divide-divider">
          {shown.map((r) => (
            <li key={`${r.date}${r.period}`} className="flex h-12 items-center justify-between text-[13px] text-navy">
              <span>
                {slashDate(r.date)}（{r.period}限）
              </span>
              <Badge tone={TONE[r.status]}>{STATUS_LABEL[r.status]}</Badge>
            </li>
          ))}
        </ul>
        {records.length > 5 && (
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            className="mt-2 flex h-11 w-full items-center justify-center gap-1.5 rounded-card border border-line bg-white text-[13px] font-bold text-navy"
          >
            {all ? "折りたたむ" : `全${records.length}件を表示する`}
            <ChevronDown size={16} className={cx(all && "rotate-180")} />
          </button>
        )}
      </section>

      <section className="card mx-6 px-4 pb-4 pt-3">
        <h2 className="flex items-center gap-2 text-[18px] font-bold text-navy">
          <NotebookPen size={18} className="text-sky" />
          自分用のメモ
        </h2>
        <p className="mt-1.5 text-[11px] leading-[15px] text-sub2">
          遅刻・欠席の理由や授業について自由に残せます。
          <br />
          学校の正式な記録には反映されません。
        </p>
        <label htmlFor="memo" className="sr-only">
          メモ
        </label>
        <textarea
          id="memo"
          rows={3}
          value={text}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="例：電車遅延のため遅刻"
          className="input mt-2 resize-none py-2.5"
        />
        <button
          type="button"
          onClick={() => {
            setMemos({ ...memos, [course.id]: text.trim() });
            setDraft(null);
          }}
          disabled={draft === null || text.trim() === saved}
          className="btn-primary mt-2 h-11 w-full text-[14px] disabled:opacity-50"
        >
          メモを保存
        </button>
        {saved && (
          <p className="mt-2 rounded-lg bg-[#eef6fc] px-2.5 py-1.5 text-[12px] text-navy">保存したメモ：{saved}</p>
        )}
      </section>
    </div>
  );
}
