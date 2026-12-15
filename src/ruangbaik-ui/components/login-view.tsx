"use client";

import { useActionState } from "react";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { Logo } from "./logo";

export type LoginState = { error?: string };
export type LoginAction = (prev: LoginState, formData: FormData) => Promise<LoginState>;

/**
 * Halaman login Ruang Baik: panel brand navy (desktop) + form email/password.
 * Logika masuk sepenuhnya milik app — kirim server action lewat `action`
 * (menerima field `email` dan `password`, mengembalikan { error } bila gagal).
 */
export function LoginView({
  action,
  appName = "Ruang Baik",
  headline = "Kerja rapi,",
  headlineAccent = "baik bersama.",
  description = "Satu ruang yang tertib dan dapat dipertanggungjawabkan untuk seluruh tim kita.",
  emailPlaceholder = "nama@ruangbaik.com",
  helpText = "Butuh akses? Hubungi admin organisasi Anda.",
  extraFields,
}: {
  action: LoginAction;
  appName?: string;
  headline?: string;
  headlineAccent?: string;
  description?: string;
  emailPlaceholder?: string;
  helpText?: React.ReactNode;
  /** Field tambahan di dalam form (mis. hidden callbackUrl). */
  extraFields?: React.ReactNode;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <main className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      {/* Panel brand: navy bergradasi, judul putih + penekanan amber (pola poster Ruang Baik). */}
      <section className="bg-brand-gradient relative hidden overflow-hidden p-12 text-white lg:flex lg:flex-col">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/emblem-white.png" alt="" aria-hidden className="pointer-events-none absolute -right-28 -bottom-28 w-[520px] opacity-[0.06] select-none" />
        <div className="flex items-center justify-between">
          <p className="font-bold italic"><span className="text-sun-500">#</span>BaikBareng</p>
          <Logo />
        </div>
        <div className="my-auto max-w-md">
          <p className="font-accent text-xs font-semibold tracking-[0.2em] text-navy-300 uppercase">{appName}</p>
          <h1 className="mt-4 text-4xl leading-tight !text-white xl:text-5xl">
            {headline}<br /><span className="text-sun-500">{headlineAccent}</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-navy-200">{description}</p>
        </div>
        <p className="font-accent text-xs text-navy-300">Yayasan Ruang Baik Bersama · ruangbaik.com</p>
      </section>

      <section className="flex items-center justify-center bg-navy-50 p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden"><Logo tone="dark" /></div>
          <p className="eyebrow">Selamat datang kembali</p>
          <h2 className="mt-2 text-3xl">Masuk ke akun Anda</h2>
          <p className="mt-2 text-sm text-navy-500">Gunakan email dan password yang terdaftar di organisasi Anda.</p>

          <form action={formAction} className="mt-8 space-y-5">
            {extraFields}
            <div>
              <label className="label" htmlFor="email">Email</label>
              <div className="relative">
                <Mail size={16} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-navy-400" />
                <input className="input !py-2.5 !pl-10" id="email" name="email" type="email" required autoComplete="email" placeholder={emailPlaceholder} />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="password">Password</label>
              <div className="relative">
                <Lock size={16} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-navy-400" />
                <input className="input !py-2.5 !pl-10" id="password" name="password" type="password" required minLength={8} autoComplete="current-password" placeholder="Minimal 8 karakter" />
              </div>
            </div>
            {state.error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>}
            <button className="btn-primary w-full !py-2.5" type="submit" disabled={pending}>
              {pending ? "Memproses…" : <>Masuk <ArrowRight size={16} /></>}
            </button>
          </form>
          {helpText && <p className="font-accent mt-10 text-center text-[11px] text-navy-400">{helpText}</p>}
        </div>
      </section>
    </main>
  );
}
