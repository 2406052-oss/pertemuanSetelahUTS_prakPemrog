import {
  CalendarDays,
  ChartNoAxesColumn,
  CheckCircle2,
  Clock3,
  GraduationCap,
  LayoutDashboard,
  ListChecks,
  NotebookPen,
  Settings,
  Timer,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: CalendarDays, label: "Jadwal Kuliah" },
  { icon: ListChecks, label: "Tugas" },
  { icon: NotebookPen, label: "Catatan" },
  { icon: Timer, label: "Fokus Belajar" },
  { icon: ChartNoAxesColumn, label: "Statistik" },
];

const tasks = [
  { title: "Kuis Basis Data", meta: "Hari ini · 23.59", tone: "text-orange-500", done: false },
  { title: "Redesign Aplikasi Kantin", meta: "2 hari lagi", tone: "text-amber-500", done: false },
  { title: "Latihan Array & Sorting", meta: "Selesai", tone: "text-emerald-500", done: true },
];

const bars = [42, 68, 54, 88, 72, 96, 60];

export function DashboardMock({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-slate-900/10 dark:shadow-black/40",
        className,
      )}
      role="img"
      aria-label="Pratinjau dashboard KampusFlow menampilkan ringkasan tugas, jadwal, dan grafik produktivitas"
    >
      <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-2.5">
        <span className="size-2 rounded-full bg-rose-400/70" />
        <span className="size-2 rounded-full bg-amber-400/70" />
        <span className="size-2 rounded-full bg-emerald-400/70" />
        <span className="ml-3 hidden rounded-md border border-border bg-card px-2 py-0.5 text-[9px] text-muted-foreground sm:block">
          app.kampusflow.id/dashboard
        </span>
      </div>

      <div className="flex bg-background">
        <aside className="hidden w-[132px] shrink-0 flex-col border-r border-border bg-card p-2.5 sm:flex">
          <div className="mb-4 flex items-center gap-1.5 px-1.5">
            <span className="flex size-5 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <GraduationCap className="size-3" />
            </span>
            <span className="text-[10px] font-bold tracking-tight">
              Kampus<span className="text-primary">Flow</span>
            </span>
          </div>
          <div className="space-y-0.5">
            {nav.map((item) => (
              <div
                key={item.label}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-1.5 py-1.5 text-[8px] font-medium",
                  item.active
                    ? "bg-accent text-primary"
                    : "text-muted-foreground",
                )}
              >
                <item.icon className="size-2.5" />
                {item.label}
              </div>
            ))}
          </div>
          <div className="mt-auto rounded-lg border border-border bg-muted/40 p-2">
            <p className="text-[7px] font-semibold">Target belajar</p>
            <div className="mt-1.5 h-1 rounded-full bg-border">
              <div className="h-1 w-[68%] rounded-full bg-primary" />
            </div>
            <p className="mt-1 text-[7px] text-muted-foreground">82 / 120 menit</p>
          </div>
          <div className="mt-2 flex items-center gap-1.5 border-t border-border pt-2">
            <span className="flex size-4 items-center justify-center rounded-full bg-primary/10 text-[6px] font-bold text-primary">
              RP
            </span>
            <span className="text-[7px] font-medium">Raka Pratama</span>
          </div>
        </aside>

        <div className="min-w-0 flex-1 p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <p className="text-[7px] text-muted-foreground sm:text-[8px]">
                Rabu, 2 Desember
              </p>
              <p className="text-[11px] font-semibold tracking-tight sm:text-xs">
                Selamat pagi, Raka 👋
              </p>
            </div>
            <div className="flex gap-1">
              <span className="flex size-4 items-center justify-center rounded border border-border bg-card">
                <Settings className="size-2 text-muted-foreground" />
              </span>
              <span className="size-4 rounded-full bg-primary/15" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {[
              { label: "Tugas hari ini", value: "3", icon: Clock3, tint: "bg-amber-500/10 text-amber-600" },
              { label: "Belum selesai", value: "6", icon: ListChecks, tint: "bg-primary/10 text-primary" },
              { label: "Jam belajar", value: "7,5", icon: Timer, tint: "bg-emerald-500/10 text-emerald-600" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg border border-border bg-card p-2">
                <div className={cn("mb-1 flex size-3.5 items-center justify-center rounded", stat.tint)}>
                  <stat.icon className="size-2" />
                </div>
                <p className="text-[11px] font-bold leading-none sm:text-sm">{stat.value}</p>
                <p className="mt-1 text-[6px] text-muted-foreground sm:text-[7px]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-1.5 grid grid-cols-5 gap-1.5">
            <div className="col-span-3 rounded-lg border border-border bg-card p-2">
              <div className="mb-1.5 flex items-center justify-between">
                <p className="text-[8px] font-semibold">Produktivitas mingguan</p>
                <span className="rounded bg-emerald-500/10 px-1 py-0.5 text-[6px] font-medium text-emerald-600">
                  +18%
                </span>
              </div>
              <div className="flex h-14 items-end gap-1">
                {bars.map((height, index) => (
                  <div key={index} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className={cn(
                        "w-full rounded-sm",
                        index === 5 ? "bg-primary" : "bg-primary/20",
                      )}
                      style={{ height: `${height * 0.42}px` }}
                    />
                    <span className="text-[5px] text-muted-foreground">
                      {["S", "S", "R", "K", "J", "S", "M"][index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-2 rounded-lg border border-border bg-card p-2">
              <p className="mb-1.5 text-[8px] font-semibold">Jadwal berikutnya</p>
              <div className="rounded-md border border-primary/15 bg-primary/5 p-1.5">
                <p className="text-[7px] font-semibold text-primary">Interaksi Manusia Komputer</p>
                <p className="mt-0.5 text-[6px] text-muted-foreground">10.00–12.30 · C.104</p>
              </div>
              <div className="mt-1.5 space-y-1">
                <div className="flex items-center gap-1">
                  <span className="size-1 rounded-full bg-amber-500" />
                  <p className="truncate text-[6px] text-muted-foreground">Studi kasus query lanjutan</p>
                </div>
                <div className="flex items-center gap-1">
                  <span className="size-1 rounded-full bg-rose-500" />
                  <p className="truncate text-[6px] text-muted-foreground">Ujian Statistika · 8.00</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-1.5 grid grid-cols-5 gap-1.5">
            <div className="col-span-3 rounded-lg border border-border bg-card p-2">
              <div className="mb-1 flex items-center justify-between">
                <p className="text-[8px] font-semibold">Tugas terdekat</p>
                <span className="text-[6px] font-medium text-primary">Lihat semua</span>
              </div>
              {tasks.map((task) => (
                <div
                  key={task.title}
                  className="flex items-center gap-1.5 border-b border-border/60 py-1 last:border-0"
                >
                  <CheckCircle2
                    className={cn(
                      "size-2.5",
                      task.done ? "text-emerald-500" : "text-muted-foreground/40",
                    )}
                  />
                  <span
                    className={cn(
                      "flex-1 truncate text-[7px]",
                      task.done && "text-muted-foreground line-through",
                    )}
                  >
                    {task.title}
                  </span>
                  <span className={cn("text-[6px]", task.tone)}>{task.meta}</span>
                </div>
              ))}
            </div>
            <div className="col-span-2 rounded-lg border border-border bg-card p-2">
              <div className="mb-1 flex items-center justify-between">
                <p className="text-[8px] font-semibold">Catatan terbaru</p>
                <NotebookPen className="size-2 text-muted-foreground" />
              </div>
              <div className="rounded-md bg-muted/60 p-1.5">
                <p className="text-[7px] font-medium">Normalisasi Basis Data</p>
                <p className="mt-0.5 line-clamp-2 text-[6px] leading-relaxed text-muted-foreground">
                  Tujuan: mengurangi redundansi dan anomali data dengan 1NF, 2NF, 3NF…
                </p>
              </div>
              <div className="mt-1 flex items-center justify-between text-[6px] text-muted-foreground">
                <span>Diperbarui 2 jam lalu</span>
                <span className="text-primary">Buka</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
