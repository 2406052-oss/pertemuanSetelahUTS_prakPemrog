import Link from "next/link";
import type { ReactNode } from "react";
import {
  BarChart3,
  CalendarDays,
  GraduationCap,
  ListChecks,
  Sparkles,
  Timer,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const benefits = [
  { icon: CalendarDays, text: "Jadwal kuliah mingguan yang rapi" },
  { icon: ListChecks, text: "Tugas dengan prioritas dan progress" },
  { icon: Timer, text: "Sesi fokus Pomodoro yang akurat" },
  { icon: BarChart3, text: "Statistik belajar yang bermakna" },
];

export function AuthShell({
  children,
  mode,
}: {
  children: ReactNode;
  mode: "login" | "register";
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="relative hidden w-[46%] max-w-[560px] flex-col overflow-hidden bg-primary p-10 text-white lg:flex">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-dots opacity-[0.1]" />
          <div className="absolute -right-20 top-16 size-72 rounded-full bg-indigo-400/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 size-80 rounded-full bg-indigo-950/25 blur-3xl" />
        </div>

        <div className="relative">
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label="KampusFlow">
            <span className="flex size-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <GraduationCap className="size-5" />
            </span>
            <span className="text-[17px] font-bold tracking-tight">
              Kampus<span className="text-indigo-200">Flow</span>
            </span>
          </Link>
        </div>

        <div className="relative mt-20 max-w-md">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-medium">
            <Sparkles className="size-3" />
            {mode === "login" ? "Selamat datang kembali" : "Mulai perjalananmu"}
          </span>
          <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.12] tracking-tight">
            {mode === "login"
              ? "Semester tetap padat, kepala tetap tenang."
              : "Satu ruang untuk seluruh perkuliahanmu."}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-indigo-100">
            {mode === "login"
              ? "Lanjutkan progres belajarmu, cek deadline terdekat, dan mulai sesi fokus berikutnya."
              : "Daftar sekali, lalu atur jadwal, tugas, catatan, dan target belajar dengan cara yang lebih manusiawi."}
          </p>

          <ul className="mt-8 space-y-3.5">
            {benefits.map((benefit) => (
              <li key={benefit.text} className="flex items-center gap-3 text-sm text-indigo-50">
                <span className="flex size-8 items-center justify-center rounded-lg border border-white/15 bg-white/10">
                  <benefit.icon className="size-4" />
                </span>
                {benefit.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-auto rounded-xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm">
          <p className="text-sm leading-relaxed text-indigo-50">
            “Dulu aku pakai tiga aplikasi berbeda. Sekarang cukup buka KampusFlow
            sekali di pagi hari, dan tahu persis harus mulai dari mana.”
          </p>
          <div className="mt-4 flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-full bg-white/15 text-[10px] font-bold">
              NA
            </span>
            <div>
              <p className="text-xs font-semibold">Nadia Amelia</p>
              <p className="text-[11px] text-indigo-200">Mahasiswa Sistem Informasi</p>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="inline-flex items-center gap-2 lg:invisible" aria-label="Kembali ke beranda KampusFlow">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="size-4" />
            </span>
            <span className="text-sm font-bold tracking-tight">
              Kampus<span className="text-primary">Flow</span>
            </span>
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex flex-1 items-center justify-center px-5 pb-10 sm:px-8">
          <div className="w-full max-w-[420px]">{children}</div>
        </div>

        <p className="px-8 pb-6 text-center text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} KampusFlow · Prototype akademik
        </p>
      </div>
    </div>
  );
}
