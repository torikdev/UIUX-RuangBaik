import { Montserrat, Philosopher, Raleway } from "next/font/google";

// Tipografi brand Ruang Baik: Philosopher (judul), Raleway (teks), Montserrat (label kecil).
const philosopher = Philosopher({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-philosopher", display: "swap" });
const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });

/** Pasang di <html className={fontVariables}> pada root layout. */
export const fontVariables = `${philosopher.variable} ${raleway.variable} ${montserrat.variable}`;

/** Warna bilah browser/PWA (Navy Ruang). */
export const BRAND_THEME_COLOR = "#3A415B";
