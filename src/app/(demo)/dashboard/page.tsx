import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Inbox, Package, Users, Wallet } from "lucide-react";
import { Badge, Card, Empty, StatCard } from "@/ruangbaik-ui";

export const metadata = { title: "Ringkasan" };

const ROWS = [
  { code: "RB-001", name: "Pengadaan laptop tim program", owner: "General Affairs", status: "Disetujui", tone: "success" as const },
  { code: "RB-002", name: "Rekap kehadiran November", owner: "HCM", status: "Menunggu", tone: "accent" as const },
  { code: "RB-003", name: "Laporan kas bulanan", owner: "Neraca", status: "Draf", tone: "neutral" as const },
  { code: "RB-004", name: "Surat undangan rapat pengurus", owner: "Admin", status: "Ditolak", tone: "danger" as const },
];

export default function DashboardDemo() {
  return (
    <>
      <section className="bg-brand-gradient relative overflow-hidden rounded-3xl px-6 py-8 text-white shadow-lift sm:px-10 sm:py-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/emblem-white.png" alt="" aria-hidden className="pointer-events-none absolute -top-10 -right-8 w-64 opacity-[0.07] select-none" />
        <p className="font-accent text-xs font-semibold tracking-[0.18em] text-navy-300 uppercase">Senin, 15 Desember 2026</p>
        <h1 className="mt-3 text-3xl !text-white sm:text-4xl">
          Selamat pagi, <span className="text-sun-500">Sahabat Baik</span>
        </h1>
        <p className="mt-2 max-w-xl text-navy-200">
          Ini contoh hero dasbor. Pakai pola yang sama di semua aplikasi Ruang Baik agar terasa satu keluarga.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/komponen" className="btn-accent">Lihat komponen <ArrowRight size={16} /></Link>
          <Link href="/login" className="btn border border-white/20 text-white hover:bg-white/10">Halaman login</Link>
        </div>
      </section>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard label="Permintaan masuk" value={128} icon={<Inbox size={18} />} />
        <StatCard label="Aset aktif" value={342} icon={<Package size={18} />} />
        <StatCard label="Karyawan" value={56} icon={<Users size={18} />} hint="Termasuk relawan tetap" />
        <StatCard label="Saldo kas" value="Rp 48,2 jt" icon={<Wallet size={18} />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card title="Pekerjaan terbaru" className="lg:col-span-2" action={<Link href="/komponen" className="btn-ghost !px-2 text-xs">Semua</Link>}>
          <div className="-mx-5 overflow-x-auto">
            <table className="table-base">
              <thead><tr><th className="!pl-5">Kode</th><th>Perihal</th><th>Aplikasi</th><th className="!pr-5">Status</th></tr></thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.code}>
                    <td className="!pl-5 font-semibold text-navy-700">{r.code}</td>
                    <td>{r.name}</td>
                    <td className="text-navy-500">{r.owner}</td>
                    <td className="!pr-5"><Badge tone={r.tone}>{r.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card title="Agenda terdekat">
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><Clock size={16} className="mt-0.5 text-sun-600" /><div><p className="font-semibold text-navy-800">Rapat pengurus</p><p className="text-navy-500">Rabu, 09.00 WIB</p></div></li>
            <li className="flex gap-3"><CheckCircle2 size={16} className="mt-0.5 text-emerald-600" /><div><p className="font-semibold text-navy-800">Audit aset semester</p><p className="text-navy-500">Jumat, 13.30 WIB</p></div></li>
          </ul>
          <div className="mt-4 border-t pt-2"><Empty text="Tidak ada agenda lain minggu ini." /></div>
        </Card>
      </div>
    </>
  );
}
