import { clsx } from "clsx";

export function PageHeader({ title, subtitle, eyebrow, children }: {
  title: string; subtitle?: string; eyebrow?: string; children?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {eyebrow && <p className="eyebrow mb-1.5">{eyebrow}</p>}
        <h1 className="text-2xl sm:text-[28px]">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-navy-500">{subtitle}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

export function Card({ title, action, className, children }: {
  title?: string; action?: React.ReactNode; className?: string; children: React.ReactNode;
}) {
  return (
    <section className={clsx("card", className)}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="text-lg">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function StatCard({ label, value, icon, hint }: {
  label: string; value: React.ReactNode; icon?: React.ReactNode; hint?: string;
}) {
  return (
    <div className="card group relative overflow-hidden !p-4 transition hover:shadow-lift sm:!p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-navy-500">{label}</p>
        {icon && <span className="grid size-9 place-items-center rounded-xl bg-navy-100 text-navy-700 transition group-hover:bg-sun-100 group-hover:text-sun-800">{icon}</span>}
      </div>
      <p className="font-display mt-2 text-2xl font-bold text-navy-800 sm:text-3xl">{value}</p>
      {hint && <p className="mt-1 text-xs text-navy-400">{hint}</p>}
    </div>
  );
}

const BADGE_TONES = {
  neutral: "bg-navy-100 text-navy-700",
  accent: "bg-sun-100 text-sun-800",
  success: "bg-emerald-50 text-emerald-700",
  danger: "bg-red-50 text-red-700",
} as const;

export function Badge({ tone = "neutral", children }: { tone?: keyof typeof BADGE_TONES; children: React.ReactNode }) {
  return <span className={clsx("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold", BADGE_TONES[tone])}>{children}</span>;
}

export function Empty({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center gap-2 py-8 text-center">
      <span className="grid size-10 place-items-center rounded-full bg-navy-100 text-navy-400" aria-hidden>
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4Z" strokeLinejoin="round" /></svg>
      </span>
      <p className="text-sm text-navy-400">{text}</p>
    </div>
  );
}
