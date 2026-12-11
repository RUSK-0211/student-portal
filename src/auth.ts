import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

// Phase 1: デモ用の固定アカウント。Phase 2 で Prisma(User) + bcrypt に差し替える。
const DEMO_USER = {
  id: "5f1c3a52-0000-4000-8000-000000000001",
  studentNo: "20260001",
  password: "demo1234",
  name: "田中 太郎",
};

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        studentNo: { label: "学籍番号" },
        password: { label: "パスワード", type: "password" },
      },
      authorize: async (credentials) => {
        const studentNo = String(credentials?.studentNo ?? "").trim();
        const password = String(credentials?.password ?? "");
        if (studentNo === DEMO_USER.studentNo && password === DEMO_USER.password) {
          return { id: DEMO_USER.id, name: DEMO_USER.name };
        }
        return null;
      },
    }),
  ],
});
