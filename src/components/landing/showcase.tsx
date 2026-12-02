import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardMock } from "@/components/landing/dashboard-mock";

const points = [
  "Ringkasan tugas hari ini, kelas berikutnya, dan jam belajar minggu ini.",
  "Checklist tugas terdekat dengan penanda terlambat dan mendekati deadline.",
  "Grafik produktivitas mingguan dari sesi fokus dan tugas yang selesai.",
  "Quick action untuk langsung menambah tugas, jadwal, atau memulai fokus.",
];

export function Showcase() {
  return (
    <section id="preview" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Dashboard
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Pagi dibuka dengan satu pertanyaan: hari ini fokus ke apa?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              KampusFlow merangkum semua yang penting di satu dashboard. Kamu tidak
              perlu membuka lima aplikasi berbeda hanya untuk tahu apa yang harus
              dikerjakan hari ini.
            </p>

            <ul className="mt-7 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-muted-foreground">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/register">
                  Coba dashboard-mu
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <a href="#cara-kerja">Pelajari cara kerjanya</a>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-primary/[0.05]" />
            <DashboardMock />
            <div className="absolute -bottom-5 left-6 rounded-xl border border-border bg-card px-4 py-3 shadow-lg">
              <p className="text-[10px] font-medium text-muted-foreground">Rata-rata peningkatan fokus</p>
              <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">+38% dalam 2 minggu</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
