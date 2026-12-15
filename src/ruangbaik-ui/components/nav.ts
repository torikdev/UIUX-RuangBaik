/**
 * Tipe & helper navigasi sidebar. File ini sengaja TIDAK memakai "use client"
 * agar konstanta/helper-nya aman diimpor dari server component.
 */

/** Nama ikon yang dikenal sidebar (lihat ICONS di sidebar.tsx; tambah di sana bila perlu). */
export type NavIcon =
  | "dashboard" | "home" | "bell" | "inbox" | "send" | "forward" | "badge" | "book" | "archive" | "chart"
  | "tags" | "file" | "workflow" | "building" | "users" | "user" | "network" | "briefcase" | "shield"
  | "calendar" | "history" | "settings" | "wallet" | "receipt" | "package" | "truck" | "clipboard"
  | "clock" | "folder" | "list" | "map" | "help";

/** Cookie pilihan sidebar desktop ("collapsed" | "expanded"); dibaca server agar tidak berkedip. */
export const SIDEBAR_COOKIE = "rb_sidebar";

/** permission: null = selalu tampil; selain itu dicocokkan oleh filterNav(). */
export type NavItem = { label: string; href: string; icon: NavIcon; permission?: string | null };
export type NavGroup = { title: string; items: NavItem[] };

/**
 * Saring menu berdasarkan izin pengguna. "*" di dalam set = semua izin (super admin).
 * Kelompok yang kosong setelah disaring ikut dibuang.
 */
export function filterNav(groups: NavGroup[], permissions: Set<string>): NavGroup[] {
  const all = permissions.has("*");
  return groups
    .map((g) => ({ ...g, items: g.items.filter((i) => !i.permission || all || permissions.has(i.permission)) }))
    .filter((g) => g.items.length > 0);
}
