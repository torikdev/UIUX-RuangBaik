import { clsx } from "clsx";

/**
 * Logo resmi Ruang Baik (file dari tim brand, disimpan di public/brand/).
 * - tone "light": versi putih untuk latar navy/gelap.
 * - tone "dark": versi navy untuk latar putih/terang.
 * Aturan brand: jangan diregangkan/diputar/diberi efek; area aman ≥ tinggi
 * huruf "R"; lebar minimum digital 140px (lengkap) dan 32px (emblem).
 */
export function Logo({ className, tone = "light", emblemOnly = false }: {
  className?: string; tone?: "light" | "dark"; emblemOnly?: boolean;
}) {
  const color = tone === "light" ? "white" : "navy";
  if (emblemOnly) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`/brand/emblem-${color}.png`} alt="Ruang Baik" width={32} height={36} className={clsx("h-9 w-auto shrink-0", className)} />;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/brand/logo-${color}.png`} alt="Ruang Baik" width={144} height={68} className={clsx("h-[68px] w-auto shrink-0", className)} />;
}
