import Link from "next/link";
import { ShieldAlert } from "lucide-react";

/** Tampilan 403 — pakai di app/forbidden.tsx (Next.js authInterrupts) atau halaman 403 manual. */
export function ForbiddenView({
  title = "Tidak ada izin",
  message = "Akun kamu belum punya akses ke halaman ini. Hubungi admin organisasi bila kamu memerlukannya.",
  backHref = "/dashboard",
  backLabel = "Kembali ke dasbor",
}: { title?: string; message?: string; backHref?: string; backLabel?: string }) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center p-4">
      <div className="card w-full max-w-md !p-8 text-center">
        <span className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-sun-100 text-sun-800"><ShieldAlert size={22} /></span>
        <h1 className="mb-2 text-2xl">{title}</h1>
        <p className="mb-6 text-sm text-navy-500">{message}</p>
        <Link className="btn-primary" href={backHref}>{backLabel}</Link>
      </div>
    </main>
  );
}
