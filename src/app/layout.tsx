import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/lib/auth";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "KampusFlow — Kuliah Lebih Teratur, Hidup Lebih Terarah",
    template: "%s · KampusFlow",
  },
  description:
    "Atur jadwal kuliah, selesaikan tugas tepat waktu, dan bangun kebiasaan belajar yang lebih produktif dalam satu tempat.",
  keywords: [
    "produktivitas mahasiswa",
    "jadwal kuliah",
    "manajemen tugas",
    "pomodoro",
    "catatan kuliah",
    "kalender akademik",
  ],
  applicationName: "KampusFlow",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <ThemeProvider>
          <AuthProvider>
            {children}
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
