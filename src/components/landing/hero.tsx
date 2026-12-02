"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Clock3,
  Sparkles,
  Timer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardMock } from "@/components/landing/dashboard-mock";

const stats = [
  { value: "12.000+", label: "mahasiswa aktif" },
  { value: "94%", label: "tugas selesai tepat waktu" },
  { value: "3,2×", label: "lebih fokus belajar" },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-16">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-dots opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
        <div className="absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/[0.09] blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.06] px-3.5 py-1.5 text-xs font-medium text-primary">
            <Sparkles className="size-3.5" />
            Platform produktivitas akademik untuk mahasiswa
          </span>

          <h1 className="mt-6 text-balance text-[2.5rem] font-bold leading-[1.08] tracking-[-0.04em] sm:text-6xl lg:text-[4.25rem]">
            Kuliah Lebih Teratur,
            <br />
            <span className="text-primary">Hidup Lebih Terarah.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Atur jadwal kuliah, selesaikan tugas tepat waktu, dan bangun kebiasaan
            belajar yang lebih produktif dalam satu tempat.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="xl" asChild className="w-full shadow-lg shadow-primary/20 sm:w-auto">
              <Link href="/register">
                Mulai Sekarang — Gratis
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" asChild className="w-full sm:w-auto">
              <a href="#fitur">Lihat Fitur</a>
            </Button>
          </div>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 text-xs text-muted-foreground sm:flex-row sm:gap-5">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-emerald-500" /> Gratis untuk mahasiswa
            </span>
            <span className="hidden h-3 w-px bg-border sm:block" />
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-emerald-500" /> Tanpa kartu kredit
            </span>
            <span className="hidden h-3 w-px bg-border sm:block" />
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-emerald-500" /> Data tersimpan lokal
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-12 max-w-5xl sm:mt-16"
        >
          <div className="absolute -inset-x-6 -top-6 bottom-0 -z-10 rounded-[2rem] bg-primary/[0.04] blur-2xl" />
          <DashboardMock />

          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { y: [0, -8, 0] }
            }
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-3 top-20 hidden w-48 rounded-xl border border-border bg-card p-3 shadow-xl shadow-slate-900/5 sm:block lg:-left-12"
          >
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500">
                <CalendarCheck2 className="size-3.5" />
              </span>
              <div>
                <p className="text-[10px] font-semibold">Kelas berikutnya</p>
                <p className="text-[9px] text-muted-foreground">10.00 · Ruang C.104</p>
              </div>
            </div>
            <p className="mt-2 text-[10px] font-medium">Interaksi Manusia Komputer</p>
          </motion.div>

          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { y: [0, 8, 0] }
            }
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-2 bottom-16 hidden w-52 rounded-xl border border-border bg-card p-3 shadow-xl shadow-slate-900/5 sm:block lg:-right-10"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold">
                <Timer className="size-3 text-primary" /> Sesi fokus
              </span>
              <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-medium text-emerald-600">
                +25 menit
              </span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-muted">
              <div className="h-1.5 w-[82%] rounded-full bg-primary" />
            </div>
            <p className="mt-1.5 flex items-center gap-1 text-[9px] text-muted-foreground">
              <Clock3 className="size-2.5" /> Fokus 4 dari 5 sesi hari ini
            </p>
          </motion.div>
        </motion.div>

        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.08, duration: 0.4 }}
              className="text-center"
            >
              <p className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
