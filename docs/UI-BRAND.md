# Pedoman UI & brand Ruang Baik

Tampilan mengikuti [Brand Guidelines Ruang Baik](https://ruangbaik.com/brandguidelinesruangbaik).

## Token (lihat `src/ruangbaik-ui/styles/ruangbaik.css`)
| Peran | Kelas Tailwind | Nilai |
|---|---|---|
| Navy Ruang (dominan, tombol utama) | `navy-700` | #3A415B |
| Navy Dalam / gradasi bawah | `navy-900` | #252837 |
| Navy Tengah (teks sekunder) | `navy-500` | #646C8A |
| Navy Lembut (garis, ikon nonaktif) | `navy-300` | #B9BFD3 |
| Kabut (latar lembut) | `navy-100` | #EEF0F5 |
| Amber (aksen ±3%) | `sun-500` | #FFB400 |
| Gradasi sidebar/hero | `.bg-brand-gradient` | #39455F → #252837 |

Tipografi: **Philosopher** untuk judul (`h1–h3`, `font-display`), **Raleway** untuk teks (angka dipaksa lining + tabular), **Montserrat** untuk label kecil (`font-accent`, `.eyebrow`).

Amber dipakai hemat: indikator menu aktif, tombol aksen (`.btn-accent`), garis bawah tautan, dan tanda `#` pada #BaikBareng.

## Komponen (`src/ruangbaik-ui/`)
- `AppShell`: satu kerangka untuk semua halaman berlogin; sidebar navy dikelompokkan, laci geser di mobile. Menu disaring izin oleh app lewat `filterNav()`.
- `PublicShell`: halaman mandiri (verifikasi publik, pilih organisasi, belum punya organisasi).
- `LoginView`, `ForbiddenView`: halaman login dan 403 standar.
- `ui.tsx`: `PageHeader`, `Card`, `StatCard`, `Badge`, `Empty`. `ContextSelect`: pemilih organisasi/unit di topbar.
- Kelas: `.card`, `.btn-primary`, `.btn-accent`, `.btn-outline`, `.btn-ghost`, `.input`, `.label`, `.eyebrow`, `.table-base`, `.bg-brand-gradient`.

## Logo
File resmi dari tim brand ada di `assets/brand/` (salin ke `public/brand/` app): `logo-navy.png` / `logo-white.png` (lengkap, 640px) dan `emblem-navy.png` / `emblem-white.png` (256px). Versi putih dibuat dari PNG navy resmi dengan mengganti warna saja (bentuk tidak diubah). Komponen `Logo` memilih versi: `tone="light"` (putih, untuk latar navy) atau `tone="dark"` (navy), `emblemOnly` untuk ruang sempit. Favicon dan ikon aplikasi (`icon.png`, `apple-icon.png`, `favicon.ico`) memakai emblem.
Aturan: tanpa distorsi/efek, area aman ≥ tinggi huruf "R", lebar minimum 140px (lengkap) / 32px (emblem). Bila app memakai middleware login, kecualikan path `/brand/*` dan ikon agar logo tampil di halaman login.

## Sidebar
Desktop: tombol "Ciutkan menu" di bawah sidebar (atau Ctrl/⌘+B) mengubahnya jadi rel ikon 76px dengan tooltip. Pilihan disimpan di cookie `rb_sidebar` dan dibaca server (`getSidebarCollapsed()`), jadi tidak berkedip saat halaman dimuat ulang. Mobile: laci geser lewat tombol menu.
Jangan impor konstanta dari modul `"use client"` ke server component; konstanta & tipe menu ada di `nav.ts` yang netral.
