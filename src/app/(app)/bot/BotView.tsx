"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, CalendarDays, ClipboardList, MessageSquareText, Send, SquareCheckBig } from "lucide-react";
import { answer } from "@/lib/botAnswer";
import { useAssignments } from "@/lib/useAssignments";
import { cx } from "@/components/ui";
import type { Assignment, CalendarEvent, Course, Exam, Notice } from "@/lib/types";

type Props = {
  today: string;
  courses: Course[];
  assignments: Assignment[];
  exams: Exam[];
  notices: Notice[];
  events: CalendarEvent[];
};

type Msg = { id: number; from: "bot" | "me"; text: string };

const GREETING = "こんにちは！学校ナビBOTです。\n時間割・課題・成績・お知らせなど、気になることを聞いてください。";

const SUGGESTIONS = [
  { label: "今日の予定は？", Icon: CalendarDays },
  { label: "今出ている課題は？", Icon: ClipboardList },
  { label: "試験情報を教えて", Icon: SquareCheckBig },
];

function BotIcon() {
  return (
    <span className="mt-1 flex size-[34px] shrink-0 items-center justify-center rounded-full bg-navy text-white" aria-hidden>
      <Bot size={20} />
    </span>
  );
}

export function BotView({ today, courses, assignments, exams, notices, events }: Props) {
  const { assignments: all } = useAssignments(assignments);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing]);

  const send = (raw: string) => {
    const q = raw.trim();
    if (!q || typing) return;
    setMessages((m) => [...m, { id: idRef.current++, from: "me", text: q }]);
    setInput("");
    setTyping(true);
    const a = answer(q, { today, courses, assignments: all, exams, notices, events });
    window.setTimeout(() => {
      setMessages((m) => [...m, { id: idRef.current++, from: "bot", text: a }]);
      setTyping(false);
    }, 450);
  };

  const started = messages.length > 0;

  return (
    <div className="flex min-h-[calc(100dvh-68px-16px-120px)] flex-col px-6">
      <div className="flex gap-3">
        <BotIcon />
        <div className="card flex-1 whitespace-pre-line px-4 py-6 text-[14px] leading-[22px] text-navy">{GREETING}</div>
      </div>

      {!started ? (
        <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
          <span className="flex size-[60px] items-center justify-center rounded-xl bg-white text-navy shadow-card">
            <MessageSquareText size={32} strokeWidth={1.8} />
          </span>
          <h2 className="mt-6 text-[20px] font-bold text-navy">何を知りたいですか？</h2>
          <p className="mt-3 text-[14px] leading-6 text-sub2">
            下のおすすめ質問をタップするか、
            <br />
            メッセージを入力してください
          </p>
        </div>
      ) : (
        <div className="flex-1 space-y-3 py-4" aria-live="polite">
          {messages.map((m) =>
            m.from === "me" ? (
              <div key={m.id} className="flex justify-end">
                <p className="max-w-[80%] whitespace-pre-line rounded-[16px] rounded-br-sm bg-navy px-4 py-2.5 text-[14px] leading-6 text-white">{m.text}</p>
              </div>
            ) : (
              <div key={m.id} className="flex gap-3">
                <BotIcon />
                <p className="card max-w-[80%] whitespace-pre-line px-4 py-3 text-[14px] leading-6 text-navy">{m.text}</p>
              </div>
            ),
          )}
          {typing && (
            <div className="flex gap-3">
              <BotIcon />
              <p className="card px-4 py-3 text-[14px] text-sub">入力中…</p>
            </div>
          )}
          <div ref={endRef} />
        </div>
      )}

      <div className="mt-auto">
        <p className="mb-2.5 text-[13px] font-bold text-navy">おすすめの質問</p>
        <div className="grid grid-cols-3 gap-2.5">
          {SUGGESTIONS.map(({ label, Icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => send(label)}
              className="flex h-[76px] flex-col items-center justify-center gap-1 rounded-card border border-line bg-white px-1 text-[12px] font-bold leading-4 text-navy active:opacity-80"
            >
              <Icon size={22} strokeWidth={1.8} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="mt-5 flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="メッセージを入力"
            aria-label="メッセージを入力"
            className="input h-12 flex-1"
          />
          <button
            type="submit"
            aria-label="送信"
            disabled={!input.trim() || typing}
            className={cx("flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-navy shadow-card", "disabled:opacity-50")}
          >
            <Send size={22} />
          </button>
        </form>
      </div>
    </div>
  );
}
