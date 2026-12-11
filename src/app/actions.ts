"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";

export async function login(_prev: string | null, formData: FormData): Promise<string | null> {
  try {
    await signIn("credentials", {
      studentNo: formData.get("studentNo"),
      password: formData.get("password"),
      redirectTo: "/",
    });
  } catch (e) {
    if (e instanceof AuthError) return "学籍番号またはパスワードが違います";
    throw e; // redirect は例外として投げられるので再スロー
  }
  return null;
}

export async function logout() {
  await signOut({ redirectTo: "/login" });
}
