import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  ChartNoAxesColumn,
  ListChecks,
  NotebookPen,
  Timer,
  CalendarCheck,
} from "lucide-react";

const features = [
  {
    title: "Jadwal kuliah terpusat",
    description:
      "Lihat semua kelas dalam tampilan mingguan yang rapi. Lengkap dengan dosen, ruang, dan pengingat kelas berikutnya.",
    icon: CalendarDays,
    tint: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    href: "/jadwal",
    tag: "Weekly view",
  },
  {
    title: "Tugas yang tak lagi terlewat",
    description:
      "Kelola tugas dengan kanban, prioritas, progress, dan penanda deadline. Tugas terlambat langsung terlihat jelas.",
    icon: ListChecks,
    tint: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    href: "/tugas",
    tag: "Kanban & list",
  },
  {
    title: "Kalender akademik lengkap",
    description:
      "Ujian, presentasi, dan kegiatan kampus dalam satu kalender bulanan. Klik tanggal untuk melihat detail harimu.",
    icon: CalendarCheck,
    tint: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    href: "/kalender",
    tag: "Bulan & minggu",
  },
  {
    title: "Catatan kuliah yang nyaman",
    description:
      "Tulis materi dengan editor markdown sederhana, pin catatan penting, dan temukan kembali lewat pencarian.",
    icon: NotebookPen,
    tint: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    href: "/catatan",
    tag: "Pin & cari",
  },
  {
    title: "Fokus dengan Pomodoro",
    description:
      "Timer yang tetap akurat saat berpindah tab, progress ring halus, dan riwayat sesi untuk menjaga momentum.",
    icon: Timer,
    tint: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    href: "/fokus",
    tag: "25 / 5 / 15",
  },
  {
    title: "Statistik yang bermakna",
    description:
      "Pahami pola belajarmu lewat grafik penyelesaian tugas, distribusi waktu, dan mata kuliah paling aktif.",
    icon: ChartNoAxesColumn,
    tint: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    href: "/statistik",
    tag: "Insight nyata",
  },
];

export function Features() {
  return (
    <section id="fitur" className="scroll-mt-24 border-t border-border bg-background py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Fitur unggulan
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Semua yang kamu butuhkan untuk semester yang lebih tenang.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Dirancang bukan sekadar untuk mencatat, tapi untuk membantumu mengambil
            keputusan kecil setiap hari — mulai dari tugas mana yang dikerjakan dulu.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group relative flex flex-col rounded-xl border border-border bg-card p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-lg hover:shadow-primary/[0.06]"
            >
              <div className="flex items-start justify-between">
                <span className={`flex size-10 items-center justify-center rounded-lg ${feature.tint}`}>
                  <feature.icon className="size-5" strokeWidth={1.9} />
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
              <h3 className="mt-4 text-[15px] font-semibold">{feature.title}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
              <span className="mt-4 inline-flex w-fit rounded-md border border-border bg-muted/60 px-2 py-1 text-[10px] font-medium text-muted-foreground">
                {feature.tag}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
