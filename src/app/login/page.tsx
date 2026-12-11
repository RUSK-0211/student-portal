import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh flex-col px-6 pt-[150px]">
      <h1 className="text-center text-[32px] font-bold leading-[45px] text-navy">学生ポータル</h1>
      <LoginForm />
      <p className="mt-6 text-center text-[14px] font-bold text-link">パスワードをお忘れの方はこちら</p>
    </main>
  );
}
