import Link from "next/link";
import { Logo } from "@/components/brand/logo";

const productLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/jadwal", label: "Jadwal Kuliah" },
  { href: "/tugas", label: "Tugas & Deadline" },
  { href: "/statistik", label: "Statistik Belajar" },
];

const resourceLinks = [
  { href: "#fitur", label: "Fitur" },
  { href: "#cara-kerja", label: "Cara Kerja" },
  { href: "#faq", label: "FAQ" },
  { href: "#tentang", label: "Tentang" },
];

export function LandingFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Academic productivity platform untuk mahasiswa Indonesia. Kuliah lebih
              teratur, hidup lebih terarah.
            </p>
            <p className="mt-4 inline-flex rounded-md border border-border bg-muted/60 px-2.5 py-1 text-[10px] font-medium text-muted-foreground">
              Prototype · Data tersimpan di browser
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Produk
            </h3>
            <ul className="mt-4 space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Jelajahi
            </h3>
            <ul className="mt-4 space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Akun
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/login"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Masuk
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Daftar gratis
                </Link>
              </li>
              <li>
                <Link
                  href="/pengaturan"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Pengaturan
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} KampusFlow. Dibuat untuk mahasiswa Indonesia.
          </p>
          <p className="text-xs text-muted-foreground">
            Akun demo: <span className="font-medium text-foreground">mahasiswa@kampusflow.id</span> ·{" "}
            <span className="font-medium text-foreground">mahasiswa123</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
