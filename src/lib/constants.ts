import type { CourseColor, EventType, Priority, TaskStatus } from "@/lib/types";

export const DAY_NAMES = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
export const DAY_SHORT = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
/** Senin - Minggu, urutan tampilan kalender */
export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 7];

export const COURSE_COLORS: Record<
  CourseColor,
  {
    label: string;
    dot: string;
    soft: string;
    text: string;
    border: string;
    accent: string;
    hex: string;
  }
> = {
  indigo: {
    label: "Indigo",
    dot: "bg-indigo-500",
    soft: "bg-indigo-500/10",
    text: "text-indigo-600 dark:text-indigo-400",
    border: "border-indigo-500/25",
    accent: "bg-indigo-500",
    hex: "#4f46e5",
  },
  violet: {
    label: "Violet",
    dot: "bg-violet-500",
    soft: "bg-violet-500/10",
    text: "text-violet-600 dark:text-violet-400",
    border: "border-violet-500/25",
    accent: "bg-violet-500",
    hex: "#8b5cf6",
  },
  sky: {
    label: "Biru",
    dot: "bg-sky-500",
    soft: "bg-sky-500/10",
    text: "text-sky-600 dark:text-sky-400",
    border: "border-sky-500/25",
    accent: "bg-sky-500",
    hex: "#0ea5e9",
  },
  emerald: {
    label: "Hijau",
    dot: "bg-emerald-500",
    soft: "bg-emerald-500/10",
    text: "text-emerald-600 dark:text-emerald-400",
    border: "border-emerald-500/25",
    accent: "bg-emerald-500",
    hex: "#10b981",
  },
  amber: {
    label: "Kuning",
    dot: "bg-amber-500",
    soft: "bg-amber-500/10",
    text: "text-amber-600 dark:text-amber-400",
    border: "border-amber-500/25",
    accent: "bg-amber-500",
    hex: "#f59e0b",
  },
  rose: {
    label: "Merah",
    dot: "bg-rose-500",
    soft: "bg-rose-500/10",
    text: "text-rose-600 dark:text-rose-400",
    border: "border-rose-500/25",
    accent: "bg-rose-500",
    hex: "#f43f5e",
  },
  cyan: {
    label: "Cyan",
    dot: "bg-cyan-500",
    soft: "bg-cyan-500/10",
    text: "text-cyan-600 dark:text-cyan-400",
    border: "border-cyan-500/25",
    accent: "bg-cyan-500",
    hex: "#06b6d4",
  },
  fuchsia: {
    label: "Fuchsia",
    dot: "bg-fuchsia-500",
    soft: "bg-fuchsia-500/10",
    text: "text-fuchsia-600 dark:text-fuchsia-400",
    border: "border-fuchsia-500/25",
    accent: "bg-fuchsia-500",
    hex: "#d946ef",
  },
};

export const PRIORITIES: Record<
  Priority,
  { label: string; badge: string; dot: string }
> = {
  low: {
    label: "Rendah",
    badge: "bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-500/20",
    dot: "bg-slate-400",
  },
  medium: {
    label: "Sedang",
    badge: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
    dot: "bg-amber-500",
  },
  high: {
    label: "Tinggi",
    badge: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    dot: "bg-rose-500",
  },
};

export const TASK_STATUS: Record<
  TaskStatus,
  { label: string; short: string; badge: string; dot: string }
> = {
  todo: {
    label: "Belum dikerjakan",
    short: "Belum",
    badge: "bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-500/20",
    dot: "bg-slate-400",
  },
  "in-progress": {
    label: "Sedang dikerjakan",
    short: "Proses",
    badge: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    dot: "bg-indigo-500",
  },
  done: {
    label: "Selesai",
    short: "Selesai",
    badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    dot: "bg-emerald-500",
  },
};

export const EVENT_TYPES: Record<
  EventType,
  { label: string; badge: string; dot: string; chip: string }
> = {
  exam: {
    label: "Ujian",
    badge: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    dot: "bg-rose-500",
    chip: "bg-rose-500",
  },
  presentation: {
    label: "Presentasi",
    badge:
      "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
    dot: "bg-violet-500",
    chip: "bg-violet-500",
  },
  assignment: {
    label: "Tugas",
    badge: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
    dot: "bg-amber-500",
    chip: "bg-amber-500",
  },
  activity: {
    label: "Kegiatan",
    badge: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
    dot: "bg-sky-500",
    chip: "bg-sky-500",
  },
};

export const DEMO_EMAIL = "mahasiswa@kampusflow.id";
export const DEMO_PASSWORD = "mahasiswa123";
export const DATA_STORAGE_KEY = "kampusflow:data:v1";
export const SESSION_STORAGE_KEY = "kampusflow:session";
export const ACCOUNTS_STORAGE_KEY = "kampusflow:accounts";

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: "LayoutDashboard" },
  { href: "/jadwal", label: "Jadwal Kuliah", icon: "CalendarDays" },
  { href: "/tugas", label: "Tugas & Deadline", icon: "ListChecks" },
  { href: "/kalender", label: "Kalender", icon: "Calendar" },
  { href: "/catatan", label: "Catatan Kuliah", icon: "NotebookPen" },
  { href: "/fokus", label: "Fokus Belajar", icon: "Timer" },
  { href: "/statistik", label: "Statistik", icon: "ChartNoAxesColumn" },
  { href: "/pengaturan", label: "Pengaturan", icon: "Settings" },
] as const;
