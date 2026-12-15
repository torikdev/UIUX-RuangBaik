import { LogOut } from "lucide-react";
import { Sidebar, type SidebarBrand } from "./sidebar";
import type { NavGroup } from "./nav";

export type ShellUser = {
  name: string;
  /** Baris kedua di topbar, mis. email atau peran ("Super Admin"). */
  subtitle?: string;
};

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("") || "?";
}

/**
 * Kerangka aplikasi Ruang Baik: sidebar navy (bisa diciutkan) + topbar + area konten.
 * Murni tampilan — data (menu, pengguna, aksi keluar) dikirim lewat props oleh app.
 *
 * - `nav`: menu yang SUDAH disaring izin (pakai filterNav() dari nav.ts).
 * - `sidebarCollapsed`: hasil getSidebarCollapsed() dari server.ts agar tidak berkedip.
 * - `topbarStart`: slot kiri topbar (mis. pemilih organisasi/unit, breadcrumb, pencarian).
 * - `logoutAction`: server action untuk keluar; tombol disembunyikan bila tidak diisi.
 */
export function AppShell({
  children, nav, brand, user, sidebarCollapsed = false, topbarStart, topbarEnd, logoutAction,
  footer = "Ruang Baik · Yayasan Ruang Baik Bersama",
}: {
  children: React.ReactNode;
  nav: NavGroup[];
  brand?: SidebarBrand;
  user?: ShellUser;
  sidebarCollapsed?: boolean;
  topbarStart?: React.ReactNode;
  topbarEnd?: React.ReactNode;
  logoutAction?: () => void | Promise<void>;
  footer?: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar groups={nav} brand={brand} initialCollapsed={sidebarCollapsed} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-navy-200/70 bg-white/85 pr-4 pl-16 backdrop-blur-md sm:pr-6 lg:pl-8">
          <div className="min-w-0">{topbarStart}</div>
          <div className="flex items-center gap-2 sm:gap-3">
            {topbarEnd}
            {user && (
              <>
                <div className="hidden text-right sm:block">
                  <p className="text-sm leading-tight font-semibold text-navy-800">{user.name}</p>
                  {user.subtitle && <p className="text-xs leading-tight text-navy-500">{user.subtitle}</p>}
                </div>
                <span className="font-accent grid size-9 place-items-center rounded-full bg-navy-700 text-xs font-bold text-white ring-2 ring-sun-500/70" aria-hidden>
                  {initials(user.name)}
                </span>
              </>
            )}
            {logoutAction && (
              <form action={logoutAction}>
                <button className="btn-ghost !px-2.5" type="submit" title="Keluar" aria-label="Keluar">
                  <LogOut size={17} />
                </button>
              </form>
            )}
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
        {footer && <footer className="font-accent px-8 pb-6 text-center text-[11px] text-navy-400 lg:text-left">{footer}</footer>}
      </div>
    </div>
  );
}
