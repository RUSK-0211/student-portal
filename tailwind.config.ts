import type { Config } from "tailwindcss";

// Figma(画面制作2)から読み取ったデザイントークン
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#eaf7fe",
        navy: "#1c2a54", // sub_1
        accent: "#e89112",
        sky: "#3297ca",
        cell: "#aedaf5",
        pill: "#ebf7ff",
        tint: "#eaf6fb",
        line: "#9cbed3",
        divider: "#e4edf3",
        muted: "#64748b",
        sub: "#718099",
        sub2: "#52647e",
        link: "#246487",
        cream: "#fff7ee",
        navbg: "#fbfcfc",
      },
      fontFamily: {
        sans: [
          '"Noto Sans JP"',
          '"Hiragino Kaku Gothic ProN"',
          '"Hiragino Sans"',
          "Meiryo",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 3px 3px 0 rgba(28,42,84,0.15)",
        sheet: "0 -6px 24px 0 rgba(28,42,84,0.18)",
      },
      borderRadius: {
        card: "10px",
      },
    },
  },
  plugins: [],
};

export default config;
