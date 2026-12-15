"use server";

import type { LoginState } from "@/ruangbaik-ui";

/** Demo saja: selalu gagal dengan pesan contoh. Ganti dengan signIn() Auth.js di app sungguhan. */
export async function demoLogin(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  return { error: `Ini halaman demo, ${email || "akun"} tidak benar-benar masuk.` };
}
