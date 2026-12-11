"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";
import { BackTitle, cx } from "@/components/ui";
import { useAssignments } from "@/lib/useAssignments";
import type { Assignment, AssignmentSource } from "@/lib/types";

function Required() {
  return <span className="ml-1.5 rounded-full bg-[#fde8e8] px-1.5 py-0.5 align-middle text-[10px] font-bold text-[#b42318]">必須</span>;
}

export function AssignmentForm({ base, today }: { base: Assignment[]; today: string }) {
  const router = useRouter();
  const id = useSearchParams().get("id");
  const { assignments, add, update, ready } = useAssignments(base);

  const editing = id ? assignments.find((a) => a.id === id) : undefined;
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [due, setDue] = useState("");
  const [source, setSource] = useState<AssignmentSource>("school");
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  // 編集時は既存の値を一度だけ流し込む(localStorage 読み込み完了後)
  useEffect(() => {
    if (!ready || loaded) return;
    if (editing) {
      setTitle(editing.title);
      setSubject(editing.subject);
      setDue(editing.due);
      setSource(editing.source);
      setComment(editing.comment);
      setSubmitted(editing.submitted);
    }
    setLoaded(true);
  }, [ready, loaded, editing]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !due) {
      setError("課題名と期限は必須です");
      return;
    }
    const payload = { title: title.trim(), subject: subject.trim(), due, source, comment: comment.trim(), submitted };
    if (editing) update(editing.id, payload);
    else add(payload);
    router.push("/assignments");
  };

  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      <BackTitle title="課題の登録・編集" />

      <section className="card mx-6 space-y-3 px-3.5 pb-4 pt-3.5">
        <div>
          <label htmlFor="title" className="text-[14px] font-bold text-navy">
            課題名
            <Required />
          </label>
          <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="例：ER図作成" className="input mt-1 h-12" />
        </div>
        <div>
          <label htmlFor="subject" className="text-[14px] font-bold text-navy">
            科目名
          </label>
          <input id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="例：DB演習" className="input mt-1 h-12" />
        </div>
        <div>
          <label htmlFor="due" className="text-[14px] font-bold text-navy">
            期限
            <Required />
          </label>
          <div className="relative mt-1">
            <CalendarDays size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy" />
            <input id="due" type="date" min={undefined} value={due} onChange={(e) => setDue(e.target.value)} placeholder={`例：${today.replace(/-/g, "/")}`} className="input h-12 pl-10" />
          </div>
        </div>
        <fieldset>
          <legend className="text-[14px] font-bold text-navy">課題区分</legend>
          <div className="mt-1 grid grid-cols-2 gap-3">
            {(
              [
                ["school", "学校から"],
                ["self", "自分で設定"],
              ] as const
            ).map(([v, label]) => (
              <button
                key={v}
                type="button"
                aria-pressed={source === v}
                onClick={() => setSource(v)}
                className={cx(
                  "h-12 rounded-card border text-[13px] font-bold",
                  source === v ? "border-navy bg-navy text-white" : "border-line bg-white text-navy",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="comment" className="text-[14px] font-bold text-navy">
            コメント
          </label>
          <textarea id="comment" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="メモや注意点を入力" rows={4} className="input mt-1 resize-none py-2.5" />
        </div>
        {editing && (
          <label className="flex items-center justify-between rounded-card border border-line px-3.5 py-3 text-[14px] font-bold text-navy">
            提出済みにする
            <input type="checkbox" checked={submitted} onChange={(e) => setSubmitted(e.target.checked)} className="size-5 accent-[#1c2a54]" />
          </label>
        )}
        {error && (
          <p role="alert" className="text-[13px] font-bold text-[#b42318]">
            {error}
          </p>
        )}
      </section>

      <div className="px-6">
        <button type="submit" className="btn-primary h-12 w-full text-[16px]">
          登録・編集を完了する
        </button>
      </div>
    </form>
  );
}
