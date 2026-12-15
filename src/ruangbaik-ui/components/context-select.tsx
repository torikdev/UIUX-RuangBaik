"use client";

import { Building2, ChevronsUpDown } from "lucide-react";

/**
 * Pemilih konteks aktif di topbar (organisasi, unit, cabang, tahun buku…).
 * Langsung mengirim form saat diganti; tetap jalan tanpa JS lewat tombol <noscript>.
 */
export function ContextSelect({ options, selected, action, name = "organizationId", label = "Organisasi aktif", emptyText = "Tidak ada organisasi" }: {
  options: { id: string; name: string }[];
  selected: string;
  action: (formData: FormData) => void | Promise<void>;
  name?: string;
  label?: string;
  emptyText?: string;
}) {
  return (
    <form action={action} className="flex min-w-0 items-center gap-2">
      <label className="relative flex min-w-0 items-center">
        <span className="sr-only">{label}</span>
        <Building2 size={16} className="pointer-events-none absolute left-3 text-navy-500" />
        <select
          name={name}
          defaultValue={selected}
          onChange={(e) => e.currentTarget.form?.requestSubmit()}
          className="w-full max-w-72 min-w-0 appearance-none truncate border py-2 pr-9 pl-9 text-sm font-semibold"
          data-1p-ignore
        >
          {options.length === 0 && <option value="">{emptyText}</option>}
          {options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
        </select>
        <ChevronsUpDown size={15} className="pointer-events-none absolute right-3 text-navy-400" />
      </label>
      <noscript><button className="btn-outline" type="submit">Ganti</button></noscript>
    </form>
  );
}
