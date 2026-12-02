"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  parseISO,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppData } from "@/lib/store";
import { EVENT_TYPES } from "@/lib/constants";
import { idLocale } from "@/lib/date";
import { cn } from "@/lib/utils";

const WEEKDAY_LABELS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

export function MiniCalendar() {
  const { data } = useAppData();
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [selected, setSelected] = useState(() => new Date());

  const days = useMemo(
    () =>
      eachDayOfInterval({
        start: startOfWeek(month, { weekStartsOn: 1 }),
        end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }),
      }),
    [month],
  );

  const activityForDay = (date: Date) => {
    const key = format(date, "yyyy-MM-dd");
    const tasks = data.tasks.filter(
      (task) => format(parseISO(task.dueDate), "yyyy-MM-dd") === key,
    );
    const events = data.events.filter((event) => event.date === key);
    return { tasks, events };
  };

  const selectedActivity = activityForDay(selected);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold">
          {format(month, "MMMM yyyy", { locale: idLocale })}
        </p>
        <div className="flex items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Bulan sebelumnya"
            onClick={() => setMonth((value) => subMonths(value, 1))}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Bulan berikutnya"
            onClick={() => setMonth((value) => addMonths(value, 1))}
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-0.5 text-center">
        {WEEKDAY_LABELS.map((label) => (
          <span key={label} className="py-1 text-[10px] font-medium text-muted-foreground">
            {label}
          </span>
        ))}
        {days.map((day) => {
          const { tasks, events } = activityForDay(day);
          const isSelected = isSameDay(day, selected);
          const hasActivity = tasks.length + events.length > 0;
          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => setSelected(day)}
              aria-label={format(day, "d MMMM yyyy", { locale: idLocale })}
              aria-pressed={isSelected}
              className={cn(
                "relative mx-auto flex size-8 flex-col items-center justify-center rounded-lg text-xs transition-colors",
                !isSameMonth(day, month) && "text-muted-foreground/35",
                isSameMonth(day, month) && "hover:bg-muted",
                isToday(day) && !isSelected && "font-semibold text-primary",
                isSelected && "bg-primary font-semibold text-primary-foreground",
              )}
            >
              {format(day, "d")}
              {hasActivity ? (
                <span
                  className={cn(
                    "absolute bottom-0.5 size-1 rounded-full",
                    isSelected ? "bg-primary-foreground" : tasks.length ? "bg-amber-500" : "bg-violet-500",
                  )}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-lg border border-border bg-muted/40 px-3 py-2">
        <p className="text-[11px] font-medium text-foreground">
          {format(selected, "d MMMM", { locale: idLocale })}
        </p>
        {selectedActivity.tasks.length + selectedActivity.events.length === 0 ? (
          <p className="mt-0.5 text-[11px] text-muted-foreground">Tidak ada agenda.</p>
        ) : (
          <div className="mt-1 space-y-1">
            {selectedActivity.events.slice(0, 1).map((event) => (
              <p key={event.id} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className={cn("size-1.5 rounded-full", EVENT_TYPES[event.type].dot)} />
                <span className="truncate">{event.title}</span>
              </p>
            ))}
            {selectedActivity.tasks.slice(0, 1).map((task) => (
              <p key={task.id} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-amber-500" />
                <span className="truncate">{task.title}</span>
              </p>
            ))}
            {selectedActivity.tasks.length + selectedActivity.events.length > 2 ? (
              <p className="text-[10px] text-primary">
                +{selectedActivity.tasks.length + selectedActivity.events.length - 2} agenda lain
              </p>
            ) : null}
          </div>
        )}
      </div>

      <Link
        href="/kalender"
        className="mt-2 inline-block text-[11px] font-semibold text-primary hover:underline"
      >
        Buka kalender lengkap →
      </Link>
    </div>
  );
}
