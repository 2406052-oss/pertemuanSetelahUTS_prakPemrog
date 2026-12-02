import {
  Calendar,
  CalendarDays,
  ChartNoAxesColumn,
  LayoutDashboard,
  ListChecks,
  NotebookPen,
  Settings,
  Timer,
} from "lucide-react";

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, group: "Ruang belajar" },
  { href: "/jadwal", label: "Jadwal Kuliah", icon: CalendarDays, group: "Ruang belajar" },
  { href: "/tugas", label: "Tugas & Deadline", icon: ListChecks, group: "Ruang belajar" },
  { href: "/kalender", label: "Kalender", icon: Calendar, group: "Ruang belajar" },
  { href: "/catatan", label: "Catatan Kuliah", icon: NotebookPen, group: "Ruang belajar" },
  { href: "/fokus", label: "Fokus Belajar", icon: Timer, group: "Produktivitas" },
  { href: "/statistik", label: "Statistik", icon: ChartNoAxesColumn, group: "Produktivitas" },
  { href: "/pengaturan", label: "Pengaturan", icon: Settings, group: "Produktivitas" },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
