"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff, Lock, UserRound } from "lucide-react";
import { login } from "../actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  const [show, setShow] = useState(false);

  return (
    <form action={action} className="card mt-5 px-5 pb-[32px] pt-[22px]">
      <label htmlFor="studentNo" className="block text-[14px] font-bold leading-5 text-navy">
        学籍番号
      </label>
      <div className="relative mt-1.5">
        <UserRound size={20} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy" aria-hidden />
        <input
          id="studentNo"
          name="studentNo"
          inputMode="numeric"
          autoComplete="username"
          placeholder="学籍番号を入力"
          defaultValue="20260001"
          required
          className="input h-12 pl-11"
        />
      </div>

      <label htmlFor="password" className="mt-3 block text-[14px] font-bold leading-5 text-navy">
        パスワード
      </label>
      <div className="relative mt-1.5">
        <Lock size={20} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy" aria-hidden />
        <input
          id="password"
          name="password"
          type={show ? "text" : "password"}
          autoComplete="current-password"
          placeholder="パスワードを入力"
          defaultValue="demo1234"
          required
          className="input h-12 pl-11 pr-11"
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "パスワードを隠す" : "パスワードを表示"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-navy"
        >
          {show ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-3 text-[13px] font-bold text-[#b42318]">
          {error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-primary mt-7 h-12 w-full text-[16px] disabled:opacity-60">
        {pending ? "ログイン中…" : "ログイン"}
      </button>
      <p className="mt-3 text-center text-[11px] text-sub">デモ用アカウント: 20260001 / demo1234</p>
      <p className="mt-3 text-center text-[11px] text-sub">あらかじめ入力されているのでログインボタンを押してください</p>
    </form>
  );
}
