import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <section className="border-t border-border px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-primary/15 bg-primary px-6 py-14 text-center sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-dots opacity-[0.12]" />
          <div className="absolute -right-16 -top-16 size-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 -left-10 size-64 rounded-full bg-indigo-300/20 blur-2xl" />
        </div>
        <div className="relative mx-auto max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90">
            <GraduationCap className="size-3.5" />
            Semester baru, kebiasaan baru
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Mulai rapikan perkuliahanmu hari ini.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-indigo-100 sm:text-base">
            Gratis, tanpa kartu kredit, dan bisa langsung dicoba dengan akun demo.
            Cukup 5 menit untuk merasakan bedanya.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="xl" asChild className="bg-white text-primary hover:bg-indigo-50">
              <Link href="/register">
                Mulai Sekarang
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              size="xl"
              variant="outline"
              asChild
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/login">Masuk dengan akun demo</Link>
            </Button>
          </div>
          <p className="mt-4 text-xs text-indigo-200">
            Demo: mahasiswa@kampusflow.id · mahasiswa123
          </p>
        </div>
      </div>
    </section>
  );
}
