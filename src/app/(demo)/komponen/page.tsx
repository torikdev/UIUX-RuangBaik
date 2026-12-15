import { Plus, Search, Sparkles } from "lucide-react";
import { Badge, Card, Empty, Logo, PageHeader, StatCard } from "@/ruangbaik-ui";

export const metadata = { title: "Komponen" };

// Nama kelas ditulis utuh agar terdeteksi Tailwind (jangan dirakit dengan template string).
const NAVY = [
  ["bg-navy-50", "navy-50", "#F6F7FA"], ["bg-navy-100", "navy-100", "#EEF0F5", "Kabut"], ["bg-navy-200", "navy-200", "#DDE1EA"],
  ["bg-navy-300", "navy-300", "#B9BFD3", "Navy Lembut"], ["bg-navy-400", "navy-400", "#8E95B0"], ["bg-navy-500", "navy-500", "#646C8A", "Navy Tengah"],
  ["bg-navy-600", "navy-600", "#4A5270"], ["bg-navy-700", "navy-700", "#3A415B", "Navy Ruang"], ["bg-navy-800", "navy-800", "#2F3549"],
  ["bg-navy-900", "navy-900", "#252837", "Navy Dalam"], ["bg-navy-950", "navy-950", "#1A1C27"],
];
const SUN = [
  ["bg-sun-100", "sun-100", "#FFEFC2"], ["bg-sun-300", "sun-300", "#FFCF4D"], ["bg-sun-500", "sun-500", "#FFB400", "Amber"],
  ["bg-sun-600", "sun-600", "#DB9A00"], ["bg-sun-800", "sun-800", "#7A5600"],
];

function Swatch({ cls, name, hex, note }: { cls: string; name: string; hex: string; note?: string }) {
  return (
    <div>
      <div className={`h-14 rounded-xl border ${cls}`} />
      <p className="mt-1.5 text-xs font-semibold text-navy-800">{name}</p>
      <p className="font-accent text-[11px] text-navy-500">{hex}{note ? ` · ${note}` : ""}</p>
    </div>
  );
}

export default function KomponenPage() {
  return (
    <>
      <PageHeader eyebrow="Kit UI" title="Komponen & token" subtitle="Semua bagian yang bisa dipakai ulang di aplikasi Ruang Baik.">
        <button className="btn-outline"><Search size={16} /> Cari</button>
        <button className="btn-primary"><Plus size={16} /> Tambah data</button>
      </PageHeader>

      <div className="space-y-6">
        <Card title="Warna">
          <p className="eyebrow mb-3">navy-* (dominan)</p>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-11">
            {NAVY.map(([cls, name, hex, note]) => <Swatch key={name} cls={cls} name={name} hex={hex} note={note} />)}
          </div>
          <p className="eyebrow mt-6 mb-3">sun-* (aksen ±3%)</p>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-11">
            {SUN.map(([cls, name, hex, note]) => <Swatch key={name} cls={cls} name={name} hex={hex} note={note} />)}
          </div>
          <div className="bg-brand-gradient mt-6 rounded-xl p-4 text-sm text-white">.bg-brand-gradient · #39455F → #252837</div>
        </Card>

        <Card title="Tipografi">
          <h1 className="text-3xl">Philosopher — judul halaman</h1>
          <p className="mt-2 text-navy-700">Raleway untuk teks isi. Angka rata & tabular: 1.234.567,89</p>
          <p className="eyebrow mt-3">Montserrat · label kecil (.eyebrow)</p>
        </Card>

        <Card title="Tombol & badge">
          <div className="flex flex-wrap items-center gap-2">
            <button className="btn-primary">Utama</button>
            <button className="btn-accent"><Sparkles size={16} /> Aksen</button>
            <button className="btn-outline">Garis</button>
            <button className="btn-ghost">Hantu</button>
            <button className="btn-primary" disabled>Nonaktif</button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge>Netral</Badge><Badge tone="accent">Menunggu</Badge><Badge tone="success">Selesai</Badge><Badge tone="danger">Ditolak</Badge>
          </div>
        </Card>

        <Card title="Form">
          <form className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="n">Nama</label><input id="n" className="input" placeholder="Nama lengkap" /></div>
            <div><label className="label" htmlFor="s">Divisi</label><select id="s" className="input"><option>Program</option><option>Keuangan</option></select></div>
            <div className="sm:col-span-2"><label className="label" htmlFor="c">Catatan</label><textarea id="c" className="input" rows={3} placeholder="Tulis catatan…" /></div>
            <div><label className="label" htmlFor="f">Lampiran</label><input id="f" type="file" /></div>
          </form>
        </Card>

        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="StatCard" value="1.204" hint="Dengan hint" />
          <Card title="Empty"><Empty text="Belum ada data." /></Card>
          <Card title="Logo">
            <div className="flex items-center gap-4"><Logo tone="dark" /><Logo tone="dark" emblemOnly /></div>
            <div className="bg-brand-gradient mt-3 flex items-center gap-4 rounded-xl p-3"><Logo /><Logo emblemOnly /></div>
          </Card>
        </div>
      </div>
    </>
  );
}
