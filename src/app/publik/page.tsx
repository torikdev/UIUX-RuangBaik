import { PublicShell } from "@/ruangbaik-ui";

export const metadata = { title: "Halaman publik" };

export default function PublikDemo() {
  return (
    <PublicShell>
      <div className="card !p-8">
        <p className="eyebrow">PublicShell</p>
        <h1 className="mt-2 text-2xl">Verifikasi dokumen</h1>
        <p className="mt-2 text-sm text-navy-500">
          Kerangka untuk halaman tanpa login: verifikasi publik, pilih organisasi, atau info akun belum aktif.
        </p>
        <a href="/dashboard" className="btn-primary mt-6">Kembali ke demo</a>
      </div>
    </PublicShell>
  );
}
