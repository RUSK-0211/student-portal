"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Bot, CalendarDays, House, UserRoundCheck } from "lucide-react";
import { cx } from "./ui";

type Props = { school: string; name: string; children: React.ReactNode };

const TABS = [
  { href: "/", label: "ホーム", Icon: House, match: (p: string) => p === "/" },
  { href: "/bot", label: "BOT", Icon: Bot, match: (p: string) => p.startsWith("/bot") },
  {
    href: "/timetable",
    label: "カレンダー",
    Icon: CalendarDays,
    match: (p: string) => p.startsWith("/timetable") || p.startsWith("/calendar"),
  },
  {
    href: "/grades",
    label: "成績・出欠",
    Icon: UserRoundCheck,
    match: (p: string) => p.startsWith("/grades") || p.startsWith("/attendance-log"),
  },
  {
    href: "/info",
    label: "お知らせ",
    Icon: Bell,
    match: (p: string) => p.startsWith("/info") || p.startsWith("/assignments"),
  },
];

export function Avatar() {
  return (
    <svg viewBox="0 0 56 56" className="size-14" aria-hidden>
      <circle cx="28" cy="28" r="28" fill="#1c2a54" />
      <circle cx="28" cy="22" r="9" fill="#fff" />
      <path d="M10 46c2-9 9-13 18-13s16 4 18 13c-5 5-11 8-18 8s-13-3-18-8z" fill="#fff" />
    </svg>
  );
}

export function Shell({ school, name, children }: Props) {
  const pathname = usePathname();
  const isMyPage = pathname.startsWith("/mypage");

  return (
    <div className="relative min-h-dvh pb-[120px]">
      {!isMyPage && (
        <header className="flex h-[68px] items-start justify-between px-6 pt-5">
          <div className="leading-tight">
            <p className="text-[16px] font-bold text-navy">{school}</p>
            <p className="mt-1 text-[12px] text-navy">{name}　さん</p>
          </div>
          <Link href="/mypage" aria-label="マイページ" className="-mt-1 shrink-0 active:opacity-80">
            <Avatar />
          </Link>
        </header>
      )}
      <main className={cx(isMyPage ? "pt-6" : "pt-4")}>{children}</main>

      <nav
        aria-label="メインナビゲーション"
        className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-43px)] max-w-[359px] -translate-x-1/2 rounded-[18px] bg-navbg px-[21px] py-[14px] shadow-card"
      >
        <ul className="flex items-center justify-between">
          {TABS.map(({ href, label, Icon, match }) => {
            const active = match(pathname);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "flex w-[44px] flex-col items-center gap-1 text-[11px] leading-4",
                    active ? "font-medium text-navy" : "text-muted",
                  )}
                >
                  <Icon size={22} strokeWidth={active ? 2.6 : 2} fill={active ? "currentColor" : "none"} fillOpacity={active ? 0.15 : 0} />
                  <span className="whitespace-nowrap tracking-[-0.02em]">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
