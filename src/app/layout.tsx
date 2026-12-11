import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "学生ポータル",
  description: "毎日開きたくなる学生ポータルサイト(プロトタイプ)",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#eaf7fe",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <div className="mx-auto min-h-dvh w-full max-w-[402px] bg-bg shadow-[0_0_40px_rgba(28,42,84,0.12)]">
          {children}
        </div>
      </body>
    </html>
  );
}
