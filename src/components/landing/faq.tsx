import { Accordion, type AccordionItemData } from "@/components/ui/accordion";

const faqItems: AccordionItemData[] = [
  {
    question: "Apakah KampusFlow gratis untuk mahasiswa?",
    answer:
      "Ya. Semua fitur yang kamu lihat di sini bisa dipakai tanpa biaya. Ini adalah prototype produk, jadi kamu bisa mencoba seluruh alur mulai dari jadwal, tugas, sampai statistik tanpa berlangganan.",
  },
  {
    question: "Apakah data saya aman dan tersimpan permanen?",
    answer:
      "Untuk versi prototype, data disimpan di localStorage browser-mu, bukan di server. Artinya data tetap ada setelah refresh, tetapi akan hilang jika kamu membersihkan data browser atau memakai perangkat lain.",
  },
  {
    question: "Apakah saya bisa memakai akun demo?",
    answer:
      "Tentu. Gunakan email mahasiswa@kampusflow.id dengan password mahasiswa123 untuk langsung melihat dashboard yang sudah berisi contoh jadwal, tugas, catatan, dan riwayat fokus.",
  },
  {
    question: "Bagaimana timer fokus tetap akurat saat saya pindah tab?",
    answer:
      "Timer menghitung sisa waktu berdasarkan waktu sistem, bukan sekadar mengurangi angka setiap detik. Jadi ketika kamu kembali ke tab fokus, tampilannya langsung menyesuaikan kondisi sebenarnya.",
  },
  {
    question: "Bisakah saya mengubah atau menghapus data contoh?",
    answer:
      "Semua data bisa diedit dan dihapus. Kamu juga bisa mereset ke data demo atau mengosongkan seluruh data melalui halaman Pengaturan, lalu mulai memasukkan jadwalmu sendiri.",
  },
  {
    question: "Apakah aplikasi ini bisa dipakai di ponsel?",
    answer:
      "Ya. KampusFlow dirancang responsif untuk desktop, tablet, dan mobile, termasuk navigasi sidebar yang berubah menjadi menu geser dan tampilan kalender yang menyesuaikan lebar layar.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Masih ada yang ingin ditanyakan?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Jawaban singkat untuk hal-hal yang paling sering ditanyakan mahasiswa.
          </p>
        </div>
        <div className="mt-10">
          <Accordion items={faqItems} />
        </div>
      </div>
    </section>
  );
}
