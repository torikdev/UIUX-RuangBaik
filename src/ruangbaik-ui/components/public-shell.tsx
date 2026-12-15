import { Logo } from "./logo";

/** Kerangka halaman mandiri (verifikasi publik, pilih organisasi): pita navy + kartu di tengah. */
export function PublicShell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="min-h-screen bg-navy-50">
      <div className="bg-brand-gradient h-56 px-6 pt-6">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <p className="text-sm font-bold text-white italic"><span className="text-sun-500">#</span>BaikBareng</p>
          <Logo />
        </div>
      </div>
      <main className={`mx-auto -mt-28 px-4 pb-12 ${wide ? "max-w-2xl" : "max-w-lg"}`}>{children}</main>
      <p className="font-accent pb-8 text-center text-[11px] text-navy-400">Yayasan Ruang Baik Bersama · ruangbaik.com</p>
    </div>
  );
}
