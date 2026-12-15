# Ruang Baik UI

Kit UI/UX bersama untuk aplikasi Ruang Baik (Admin, GA, HCM, Neraca, dan yang berikutnya).
Diambil dari tampilan **Ruang Baik Admin** dan dipisahkan dari logika bisnis: tidak ada auth,
database, atau RBAC di sini. Semua data (menu, pengguna, aksi login/keluar) dikirim oleh app lewat props.

Pedoman warna, font, dan logo: [docs/UI-BRAND.md](docs/UI-BRAND.md).

| Dasbor | Sidebar diciutkan (Ctrl/⌘+B) |
|---|---|
| ![Dasbor](docs/screenshots/dashboard.png) | ![Sidebar ciut](docs/screenshots/ciut.png) |
| **Login** | **Komponen & token** |
| ![Login](docs/screenshots/login.png) | ![Komponen](docs/screenshots/komponen.png) |

## Isi

```
src/ruangbaik-ui/            ← folder kit, salin utuh ke app
  styles/ruangbaik.css       token Tailwind 4 (navy-*, sun-*, font) + gaya dasar + kelas komponen
  styles/fonts-cdn.css       font brand via Google Fonts untuk app non-Next (Laravel/Vite)
  fonts.ts                   next/font: Philosopher, Raleway, Montserrat → fontVariables
  server.ts                  getSidebarCollapsed() (baca cookie rb_sidebar)
  index.ts                   impor tunggal semua komponen
  components/
    app-shell.tsx            kerangka berlogin: sidebar + topbar + konten
    sidebar.tsx              sidebar navy, bisa diciutkan, laci di mobile
    nav.ts                   tipe menu, SIDEBAR_COOKIE, filterNav(izin)
    ui.tsx                   PageHeader, Card, StatCard, Badge, Empty
    logo.tsx                 logo resmi (navy/putih, lengkap/emblem)
    public-shell.tsx         kerangka halaman tanpa login
    context-select.tsx       pemilih organisasi/unit di topbar
    login-view.tsx           halaman login (aksi dari app)
    forbidden-view.tsx       halaman 403
  assets/                    logo & emblem resmi, icon.png, apple-icon.png, favicon.ico
src/app/                     aplikasi demo (contoh pemakaian)
```

## Menjalankan demo

```bash
npm install
npm run dev     # http://localhost:3000 → /dashboard, /komponen, /login, /publik, /izin-ditolak
```

## Memasang ke app Next.js 16 + Tailwind 4 (GA, HCM, Admin)

1. **Salin kit.** Salin `src/ruangbaik-ui/` ke `src/ruangbaik-ui/` di app. Cara lain yang lebih mudah diperbarui:
   ```bash
   git subtree add --prefix=vendor/uiux-ruangbaik https://github.com/torikdev/UIUX-RuangBaik.git main --squash
   ```
   Lalu di `tsconfig.json` → `compilerOptions.paths` tambahkan
   `"@/ruangbaik-ui/*": ["./vendor/uiux-ruangbaik/src/ruangbaik-ui/*"]` dan
   `"@/ruangbaik-ui": ["./vendor/uiux-ruangbaik/src/ruangbaik-ui"]` (sebelum `"@/*"`), sehingga impor di bawah tetap sama.
   Pembaruan berikutnya: `git subtree pull --prefix=vendor/uiux-ruangbaik https://github.com/torikdev/UIUX-RuangBaik.git main --squash`.

2. **Dependensi.** `npm i clsx lucide-react server-only` (Next, React, Tailwind 4 biasanya sudah ada).

3. **Aset.** Salin `src/ruangbaik-ui/assets/brand/*` ke `public/brand/`, dan `icon.png`, `apple-icon.png`,
   `favicon.ico` ke `src/app/`. Jika app punya middleware login, kecualikan `/brand/*` dan ikon.

4. **CSS.** Ganti isi `src/app/globals.css`:
   ```css
   @import "tailwindcss";
   @import "../ruangbaik-ui/styles/ruangbaik.css";
   ```
   Jika kit tidak berada di dalam `src/`, tambahkan `@source "../../vendor/uiux-ruangbaik/src/ruangbaik-ui";`
   agar Tailwind memindai kelas di komponennya.

5. **Font di root layout.**
   ```tsx
   import { BRAND_THEME_COLOR, fontVariables } from "@/ruangbaik-ui/fonts";
   import "./globals.css";

   export const viewport = { themeColor: BRAND_THEME_COLOR };

   export default function RootLayout({ children }: { children: React.ReactNode }) {
     return (
       <html lang="id" className={fontVariables}>
         <body className="min-h-screen antialiased">{children}</body>
       </html>
     );
   }
   ```

6. **AppShell di layout halaman berlogin.** Contoh dengan Auth.js:
   ```tsx
   // src/app/(app)/layout.tsx
   import { redirect } from "next/navigation";
   import { auth, signOut } from "@/auth";
   import { AppShell, filterNav, type NavGroup } from "@/ruangbaik-ui";
   import { getSidebarCollapsed } from "@/ruangbaik-ui/server";

   const NAV: NavGroup[] = [
     { title: "Utama", items: [{ label: "Ringkasan", href: "/dashboard", icon: "dashboard" }] },
     { title: "Aset", items: [{ label: "Inventaris", href: "/aset", icon: "package", permission: "assets.view" }] },
   ];

   export default async function AppLayout({ children }: { children: React.ReactNode }) {
     const s = await auth();
     if (!s?.user) redirect("/login");
     const permissions = new Set<string>(/* ambil dari RBAC app; "*" = semua */);
     return (
       <AppShell
         nav={filterNav(NAV, permissions)}
         brand={{ appLabel: "General Affairs", homeHref: "/dashboard" }}
         user={{ name: s.user.name ?? "Pengguna", subtitle: s.user.email ?? undefined }}
         sidebarCollapsed={await getSidebarCollapsed()}
         logoutAction={async () => { "use server"; await signOut({ redirectTo: "/login" }); }}
         footer="Ruang Baik GA · Yayasan Ruang Baik Bersama"
       >
         {children}
       </AppShell>
     );
   }
   ```
   Slot `topbarStart` untuk pemilih organisasi (`ContextSelect`) atau breadcrumb; `topbarEnd` untuk tombol tambahan (notifikasi, dsb.).
   Ikon menu yang tersedia ada di tipe `NavIcon` (`nav.ts`); tambah ikon lucide baru di peta `ICONS` pada `sidebar.tsx`.

7. **Login & 403.**
   ```tsx
   // src/app/login/page.tsx
   import { LoginView } from "@/ruangbaik-ui";
   import { loginAction } from "./actions"; // (prev, formData) => Promise<{ error?: string }>
   export default function Page() {
     return <LoginView action={loginAction} appName="Ruang Baik HCM" headline="Tim terurus," headlineAccent="baik bersama." />;
   }

   // src/app/forbidden.tsx (butuh experimental.authInterrupts di next.config)
   import { ForbiddenView } from "@/ruangbaik-ui";
   export default function Forbidden() { return <ForbiddenView />; }
   ```

8. **Halaman.** Pakai `PageHeader`, `Card`, `StatCard`, `Badge`, `Empty`, dan kelas `.btn-*`, `.input`, `.label`,
   `.table-base`, `.eyebrow`, `.bg-brand-gradient`. Lihat `src/app/(demo)/` untuk contoh lengkap.

## Memakai di app Laravel 12 (Neraca)

Komponen React tidak bisa dipakai langsung di Blade, tetapi token dan kelasnya bisa, karena Laravel 12 sudah memakai Tailwind 4 + Vite:

1. Salin `src/ruangbaik-ui/styles/` ke `resources/css/ruangbaik/` dan logo ke `public/brand/`.
2. `resources/css/app.css`:
   ```css
   @import "./ruangbaik/fonts-cdn.css";
   @import "tailwindcss";
   @import "./ruangbaik/ruangbaik.css";
   ```
3. Di Blade langsung pakai kelas yang sama: `bg-brand-gradient`, `card`, `btn-primary`, `btn-accent`, `input`, `label`,
   `table-base`, `text-navy-500`, `bg-sun-500`, dst. Struktur sidebar/topbar bisa disalin dari markup `app-shell.tsx` dan
   `sidebar.tsx` (kelasnya identik); bagian interaktif (ciutkan, laci mobile) cukup dengan Alpine.js.

## Aturan

- Hanya UI. Jangan menambah logika bisnis, auth, atau akses database ke kit ini.
- Perubahan tampilan dibuat di repo ini dulu, lalu ditarik ke tiap app (salin ulang atau `git subtree pull`).
- Nama kelas Tailwind ditulis utuh (jangan dirakit dengan template string) agar terdeteksi saat build.
