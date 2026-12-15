"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { clsx } from "clsx";
import {
  Archive, BadgeCheck, BarChart3, Bell, BookOpen, Briefcase, Building2, CalendarDays, ClipboardList, Clock, FileText,
  Folder, Forward, History, Home, Inbox, LayoutDashboard, LifeBuoy, List, Map, Menu, Network, Package, PanelLeftClose,
  PanelLeftOpen, Receipt, Send, Settings, ShieldCheck, Tags, Truck, User, Users, Wallet, Workflow, X,
  type LucideIcon,
} from "lucide-react";
import { Logo } from "./logo";
import { SIDEBAR_COOKIE, type NavGroup, type NavIcon } from "./nav";

const ICONS: Record<NavIcon, LucideIcon> = {
  dashboard: LayoutDashboard, bell: Bell, inbox: Inbox, send: Send, forward: Forward, badge: BadgeCheck,
  book: BookOpen, archive: Archive, chart: BarChart3, tags: Tags, file: FileText, workflow: Workflow,
  building: Building2, users: Users, network: Network, briefcase: Briefcase, shield: ShieldCheck,
  calendar: CalendarDays, history: History, settings: Settings, home: Home, user: User, wallet: Wallet,
  receipt: Receipt, package: Package, truck: Truck, clipboard: ClipboardList, clock: Clock, folder: Folder,
  list: List, map: Map, help: LifeBuoy,
};

/** Teks & tautan merek di sidebar — diatur per aplikasi. */
export type SidebarBrand = {
  /** Tujuan klik logo (default "/dashboard"). */
  homeHref?: string;
  /** Label kecil di bawah logo, mis. "Admin Persuratan", "General Affairs". */
  appLabel?: string;
  /** Tagline di kaki sidebar (default "BaikBareng", tanda # otomatis amber). */
  tagline?: string;
  /** Teks kecil di bawah tagline (default "ruangbaik.com"). */
  website?: string;
};

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

function NavList({ groups, onNavigate, collapsed = false }: { groups: NavGroup[]; onNavigate?: () => void; collapsed?: boolean }) {
  const pathname = usePathname();
  return (
    <nav className={clsx("flex-1 overflow-x-hidden overflow-y-auto pb-6", collapsed ? "space-y-3 px-2" : "space-y-6 px-3")} aria-label="Navigasi utama">
      {groups.map((group) => (
        <div key={group.title}>
          {collapsed
            ? <div className="mx-3 mb-3 border-t border-white/10" aria-hidden />
            : <p className="font-accent px-3 pb-2 text-[10px] font-semibold tracking-[0.18em] text-navy-300/70 uppercase">{group.title}</p>}
          <ul className="space-y-0.5">
            {group.items.map(({ href, label, icon }) => {
              const Icon = ICONS[icon];
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    title={collapsed ? label : undefined}
                    aria-label={collapsed ? label : undefined}
                    className={clsx(
                      "group relative flex items-center rounded-xl py-2 text-sm transition",
                      collapsed ? "justify-center px-0" : "gap-3 px-3",
                      active
                        ? "bg-white/10 font-semibold text-white"
                        : "text-navy-200 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    {active && <span className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-sun-500" aria-hidden />}
                    <Icon size={17} strokeWidth={active ? 2.2 : 1.8} className={active ? "text-sun-400" : "text-navy-300 group-hover:text-white"} />
                    {!collapsed && label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function SidebarBody({ groups, brand, onNavigate, collapsed = false, onToggle }: {
  groups: NavGroup[]; brand: SidebarBrand; onNavigate?: () => void; collapsed?: boolean; onToggle?: () => void;
}) {
  const { homeHref = "/dashboard", appLabel, tagline = "BaikBareng", website = "ruangbaik.com" } = brand;
  return (
    <>
      <div className={clsx("pt-6 pb-6", collapsed ? "flex flex-col items-center gap-4 px-2" : "px-6")}>
        <Link href={homeHref} onClick={onNavigate} className="inline-block" title="Beranda">
          <Logo emblemOnly={collapsed} />
        </Link>
        {!collapsed && appLabel && <p className="font-accent mt-4 text-[11px] font-medium tracking-[0.16em] text-navy-300 uppercase">{appLabel}</p>}
      </div>
      <NavList groups={groups} onNavigate={onNavigate} collapsed={collapsed} />
      <div className={clsx("border-t border-white/10 py-3", collapsed ? "px-2" : "px-4")}>
        {!collapsed && (
          <div className="px-2 pb-3">
            <p className="text-sm font-bold text-white italic"><span className="text-sun-500">#</span>{tagline.replace(/^#/, "")}</p>
            {website && <p className="font-accent mt-0.5 text-[11px] text-navy-300">{website}</p>}
          </div>
        )}
        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            className={clsx("flex w-full items-center gap-3 rounded-xl py-2 text-sm text-navy-200 hover:bg-white/5 hover:text-white", collapsed ? "justify-center" : "px-3")}
            title={collapsed ? "Tampilkan menu" : "Ciutkan menu"}
            aria-label={collapsed ? "Tampilkan menu" : "Ciutkan menu"}
            aria-expanded={!collapsed}
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <><PanelLeftClose size={18} /> Ciutkan menu</>}
          </button>
        )}
      </div>
    </>
  );
}

/**
 * Sidebar navy bergradasi. Desktop: bisa diciutkan jadi rel ikon (tombol di bawah
 * atau Ctrl/⌘+B); pilihan disimpan di cookie agar tidak berkedip saat muat ulang.
 * Mobile: laci geser.
 */
export function Sidebar({ groups, brand = {}, initialCollapsed = false }: {
  groups: NavGroup[]; brand?: SidebarBrand; initialCollapsed?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const toggle = () => setCollapsed((c) => {
    const next = !c;
    document.cookie = `${SIDEBAR_COOKIE}=${next ? "collapsed" : "expanded"}; path=/; max-age=31536000; samesite=lax`;
    return next;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b" && window.matchMedia("(min-width: 1024px)").matches) {
        e.preventDefault(); toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const pathname = usePathname();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <aside
        className={clsx(
          "bg-brand-gradient sticky top-0 hidden h-screen shrink-0 flex-col transition-[width] duration-200 ease-out lg:flex",
          collapsed ? "w-[76px]" : "w-64",
        )}
      >
        <SidebarBody groups={groups} brand={brand} collapsed={collapsed} onToggle={toggle} />
      </aside>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn-ghost fixed top-3 left-3 z-40 !p-2 lg:hidden"
        aria-label="Buka menu"
      >
        <Menu size={20} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-navy-950/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="bg-brand-gradient relative flex h-full w-72 max-w-[85vw] flex-col shadow-2xl">
            <button type="button" onClick={() => setOpen(false)} className="absolute top-4 right-4 rounded-lg p-1.5 text-navy-200 hover:bg-white/10 hover:text-white" aria-label="Tutup menu">
              <X size={18} />
            </button>
            <SidebarBody groups={groups} brand={brand} onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
