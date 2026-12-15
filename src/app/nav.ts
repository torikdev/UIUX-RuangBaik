import type { NavGroup } from "@/ruangbaik-ui";

/** Contoh menu. Di app sungguhan, isi `permission` lalu saring dengan filterNav(). */
export const DEMO_NAV: NavGroup[] = [
  { title: "Utama", items: [
    { label: "Ringkasan", href: "/dashboard", icon: "dashboard" },
    { label: "Notifikasi", href: "/notifikasi", icon: "bell", permission: "notifications.view" },
  ] },
  { title: "Kit UI", items: [
    { label: "Komponen", href: "/komponen", icon: "list" },
    { label: "Halaman login", href: "/login", icon: "user" },
    { label: "Halaman publik", href: "/publik", icon: "file" },
    { label: "Halaman 403", href: "/izin-ditolak", icon: "shield" },
  ] },
  { title: "Contoh modul", items: [
    { label: "Aset & inventaris", href: "/aset", icon: "package", permission: "assets.view" },
    { label: "Keuangan", href: "/keuangan", icon: "wallet", permission: "finance.view" },
    { label: "Karyawan", href: "/karyawan", icon: "users", permission: "employees.view" },
    { label: "Pengaturan", href: "/pengaturan", icon: "settings", permission: "settings.manage" },
  ] },
];
