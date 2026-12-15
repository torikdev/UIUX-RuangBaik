import type { Metadata, Viewport } from "next";
import { BRAND_THEME_COLOR, fontVariables } from "@/ruangbaik-ui/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Ruang Baik UI", template: "%s · Ruang Baik UI" },
  description: "Kit UI/UX bersama aplikasi Ruang Baik",
};

export const viewport: Viewport = { themeColor: BRAND_THEME_COLOR };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={fontVariables}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
