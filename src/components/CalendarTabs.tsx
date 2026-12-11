"use client";

import { useRouter } from "next/navigation";
import { Segmented } from "./ui";

/** 時間割 / カレンダー 切り替え(別ルート) */
export function CalendarTabs({ current }: { current: "timetable" | "calendar" }) {
  const router = useRouter();
  return (
    <Segmented
      className="mx-6"
      value={current}
      onChange={(v) => router.push(v === "timetable" ? "/timetable" : "/calendar")}
      options={[
        { value: "timetable", label: "時間割" },
        { value: "calendar", label: "カレンダー" },
      ]}
    />
  );
}
