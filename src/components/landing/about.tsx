import { BookOpenCheck, HeartHandshake, ShieldCheck } from "lucide-react";

const values = [
  {
    icon: BookOpenCheck,
    title: "Fokus pada yang penting",
    description:
      "Kami menghindari fitur yang menambah beban. Setiap elemen ada untuk membantumu belajar, bukan sekadar terlihat canggih.",
  },
  {
    icon: ShieldCheck,
    title: "Data tetap milikmu",
    description:
      "Prototype ini menyimpan seluruh data di browser-mu. Tidak ada data yang dikirim ke server, tidak ada iklan.",
  },
  {
    icon: HeartHandshake,
    title: "Dibuat dengan empati",
    description:
      "Dibangun oleh mahasiswa yang pernah kewalahan dengan tujuh deadline dalam satu minggu. Kami paham rasanya.",
  },
];

export function About() {
  return (
    <section
      id="tentang"
      className="scroll-mt-24 border-t border-border bg-muted/30 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Tentang KampusFlow
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Ruang belajar yang dirancang untuk ritme mahasiswa Indonesia.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              KampusFlow lahir dari catatan kecil di buku tulis: jadwal yang saling
              bertabrakan, deadline yang tertukar, dan rasa cemas setiap malam Minggu.
              Kami percaya produktivitas bukan soal bekerja lebih keras, tapi punya
              sistem yang membuat hal penting terasa lebih ringan.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Karena itu KampusFlow hadir dengan bahasa yang manusiawi, tampilan yang
              tenang, dan alur yang mengikuti kebiasaan kuliah sehari-hari — dari
              mencatat di kelas sampai menyelesaikan tugas kelompok.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {["Bahasa Indonesia", "Mobile friendly", "Dark mode", "Data lokal"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="flex gap-4 rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-sm"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <value.icon className="size-5" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{value.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
