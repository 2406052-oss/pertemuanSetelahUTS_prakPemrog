import { CalendarPlus, LineChart, UserPlus } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Buat akun dalam 30 detik",
    description:
      "Cukup nama dan email. Tidak perlu verifikasi yang bikin ribet — langsung masuk ke ruang belajarmu.",
    icon: UserPlus,
  },
  {
    step: "02",
    title: "Masukkan jadwal & tugas",
    description:
      "Tambahkan mata kuliah, deadline, dan agenda kampus. Semuanya tersusun otomatis di kalender dan dashboard.",
    icon: CalendarPlus,
  },
  {
    step: "03",
    title: "Belajar dengan lebih tenang",
    description:
      "Ikuti fokus sesi harian, pantau progress, dan akhiri minggu dengan gambaran yang jelas tentang perkuliahanmu.",
    icon: LineChart,
  },
];

export function HowItWorks() {
  return (
    <section
      id="cara-kerja"
      className="scroll-mt-24 border-t border-border bg-muted/30 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Cara kerja
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Tiga langkah, satu semester yang lebih teratur.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Tanpa setup rumit. Mulai dari data yang sudah kamu punya, rapikan
            pelan-pelan, dan rasakan bedanya dalam seminggu.
          </p>
        </div>

        <div className="relative mt-14 grid gap-6 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-10 hidden border-t border-dashed border-border md:block" />
          {steps.map((item) => (
            <div key={item.step} className="relative">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-border bg-card shadow-sm">
                <item.icon className="size-6 text-primary" strokeWidth={1.8} />
                <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full border border-border bg-card text-[10px] font-bold text-primary shadow-sm">
                  {item.step}
                </span>
              </div>
              <div className="mt-5 text-center">
                <h3 className="text-base font-semibold">{item.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
