import {
  eachDayOfInterval,
  endOfWeek,
  format,
  isWithinInterval,
  parseISO,
  startOfWeek,
} from "date-fns";
import { id as localeId } from "date-fns/locale";
import type { AppData, Course, Task } from "@/lib/types";

export function getWeekDays(ref = new Date()) {
  return eachDayOfInterval({
    start: startOfWeek(ref, { weekStartsOn: 1 }),
    end: endOfWeek(ref, { weekStartsOn: 1 }),
  });
}

export function courseDayNumber(date: Date) {
  const day = date.getDay();
  return day === 0 ? 7 : day;
}

export function getWeeklyProductivity(
  tasks: Task[],
  studyDays: AppData["studyDays"],
  ref = new Date(),
) {
  const days = getWeekDays(ref);
  return days.map((day) => {
    const key = format(day, "yyyy-MM-dd");
    const minutes = studyDays.find((item) => item.date === key)?.minutes ?? 0;
    const completed = tasks.filter(
      (task) =>
        task.completedAt && format(parseISO(task.completedAt), "yyyy-MM-dd") === key,
    ).length;
    return {
      key,
      label: format(day, "EEE", { locale: localeId }),
      date: format(day, "d MMM", { locale: localeId }),
      minutes,
      completed,
    };
  });
}

export function getTodayTasks(tasks: Task[], ref = new Date()) {
  const key = format(ref, "yyyy-MM-dd");
  return tasks.filter(
    (task) =>
      format(parseISO(task.dueDate), "yyyy-MM-dd") === key && task.status !== "done",
  );
}

export function getWeekStudyMinutes(studyDays: AppData["studyDays"], ref = new Date()) {
  const days = getWeekDays(ref);
  const keys = days.map((day) => format(day, "yyyy-MM-dd"));
  return studyDays
    .filter((day) => keys.includes(day.date))
    .reduce((total, day) => total + day.minutes, 0);
}

export function getTodayStudyMinutes(studyDays: AppData["studyDays"], ref = new Date()) {
  const key = format(ref, "yyyy-MM-dd");
  return studyDays.find((day) => day.date === key)?.minutes ?? 0;
}

export function getCompletionRate(tasks: Task[]) {
  if (tasks.length === 0) return 0;
  const done = tasks.filter((task) => task.status === "done").length;
  return Math.round((done / tasks.length) * 100);
}

export interface NextClassInfo {
  course: Course;
  ongoing: boolean;
  dayOffset: number;
}

export function getNextClass(
  courses: Course[],
  ref = new Date(),
): NextClassInfo | null {
  if (courses.length === 0) return null;
  const today = courseDayNumber(ref);
  const currentMinutes = ref.getHours() * 60 + ref.getMinutes();

  for (let offset = 0; offset < 7; offset += 1) {
    const dayNumber = ((today - 1 + offset) % 7) + 1;
    const candidates = courses
      .filter((course) => course.day === dayNumber)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));

    for (const course of candidates) {
      const [startH, startM] = course.startTime.split(":").map(Number);
      const [endH, endM] = course.endTime.split(":").map(Number);
      const start = startH * 60 + startM;
      const end = endH * 60 + endM;
      if (offset === 0) {
        if (currentMinutes >= start && currentMinutes < end) {
          return { course, ongoing: true, dayOffset: 0 };
        }
        if (start > currentMinutes) {
          return { course, ongoing: false, dayOffset: 0 };
        }
      } else {
        return { course, ongoing: false, dayOffset: offset };
      }
    }
  }
  return null;
}

export function isCourseOngoing(course: Course, ref = new Date()) {
  const [startH, startM] = course.startTime.split(":").map(Number);
  const [endH, endM] = course.endTime.split(":").map(Number);
  const current = ref.getHours() * 60 + ref.getMinutes();
  return current >= startH * 60 + startM && current < endH * 60 + endM;
}

export function dateHasEvent(
  date: Date,
  tasks: Task[],
  events: AppData["events"],
) {
  const key = format(date, "yyyy-MM-dd");
  return (
    tasks.some((task) => format(parseISO(task.dueDate), "yyyy-MM-dd") === key) ||
    events.some((event) => event.date === key)
  );
}

export function isDateInRange(date: Date, start: Date, end: Date) {
  return isWithinInterval(date, { start, end });
}

export function periodStart(period: "week" | "month" | "all", ref = new Date()) {
  if (period === "week") return startOfWeek(ref, { weekStartsOn: 1 });
  if (period === "month") return new Date(ref.getFullYear(), ref.getMonth(), 1);
  return new Date(2000, 0, 1);
}

export function filterByPeriod<T>(
  items: T[],
  getDate: (item: T) => string | Date | undefined,
  period: "week" | "month" | "all",
  ref = new Date(),
) {
  if (period === "all") return items;
  const start = periodStart(period, ref);
  const end = new Date(
    ref.getFullYear(),
    ref.getMonth(),
    ref.getDate(),
    23,
    59,
    59,
    999,
  );
  return items.filter((item) => {
    const raw = getDate(item);
    if (!raw) return false;
    const date = typeof raw === "string" ? parseISO(raw) : raw;
    return isWithinInterval(date, { start, end });
  });
}
