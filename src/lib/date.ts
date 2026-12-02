import {
  addDays,
  differenceInCalendarDays,
  format,
  isSameDay,
  isToday,
  parseISO,
  startOfDay,
} from "date-fns";
import { id as localeId } from "date-fns/locale";

export const idLocale = localeId;

export function toDateKey(date: Date | string): string {
  return format(typeof date === "string" ? parseISO(date) : date, "yyyy-MM-dd");
}

export function formatDate(
  date: Date | string,
  pattern = "d MMMM yyyy",
): string {
  return format(typeof date === "string" ? parseISO(date) : date, pattern, {
    locale: idLocale,
  });
}

export function formatTime(time: string): string {
  return time.replace(":", ".");
}

export function formatTimeRange(start: string, end: string): string {
  return `${formatTime(start)}–${formatTime(end)}`;
}

export function greetingFor(date = new Date()): string {
  const hour = date.getHours();
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 19) return "Selamat sore";
  return "Selamat malam";
}

export type DueTone = "overdue" | "today" | "soon" | "normal" | "done";

export function getDueMeta(dueDate: string, status?: string) {
  const due = parseISO(dueDate);
  const today = startOfDay(new Date());
  const diff = differenceInCalendarDays(due, today);
  const overdue = due.getTime() < Date.now();
  let tone: DueTone = "normal";
  let label = format(due, "d MMM", { locale: idLocale });

  if (status === "done") {
    tone = "done";
    label = "Selesai";
  } else if (diff < 0) {
    tone = "overdue";
    label = `Terlambat ${Math.abs(diff)} hari`;
  } else if (diff === 0) {
    tone = "today";
    label = isToday(due) && due.getTime() < Date.now() ? "Lewat tengah malam" : "Hari ini";
    if (due.getTime() < Date.now()) {
      tone = "overdue";
      label = "Lewat deadline";
    } else {
      label = `Hari ini · ${format(due, "HH.mm")}`;
    }
  } else if (diff === 1) {
    tone = "soon";
    label = "Besok";
  } else if (diff <= 3) {
    tone = "soon";
    label = `${diff} hari lagi`;
  } else {
    label = format(due, "d MMM", { locale: idLocale });
  }

  return { tone, label, diff, overdue, due };
}

export const DUE_TONE_CLASSES: Record<DueTone, string> = {
  overdue: "text-rose-600 dark:text-rose-400",
  today: "text-orange-600 dark:text-orange-400",
  soon: "text-amber-600 dark:text-amber-400",
  normal: "text-muted-foreground",
  done: "text-emerald-600 dark:text-emerald-400",
};

export function minutesToLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} menit`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} jam` : `${hours} jam ${rest} menit`;
}

export function minutesToHours(minutes: number): number {
  return Math.round((minutes / 60) * 10) / 10;
}

export function rangeDays(days: number): Date[] {
  const today = startOfDay(new Date());
  return Array.from({ length: days }, (_, index) =>
    addDays(today, index - (days - 1)),
  );
}

export { addDays, isSameDay, parseISO, startOfDay };
