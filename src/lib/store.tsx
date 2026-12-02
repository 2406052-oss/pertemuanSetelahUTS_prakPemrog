"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  AcademicEvent,
  AppData,
  Course,
  FocusSession,
  Note,
  Settings,
  Task,
  TaskStatus,
} from "@/lib/types";
import { createSeedData } from "@/lib/seed";
import { DATA_STORAGE_KEY } from "@/lib/constants";
import { toDateKey } from "@/lib/date";
import { uid } from "@/lib/utils";

export type NewCourse = Omit<Course, "id">;
export type NewTask = Omit<Task, "id" | "createdAt" | "completedAt">;
export type NewEvent = Omit<AcademicEvent, "id">;
export type NewNote = Omit<Note, "id" | "createdAt" | "updatedAt" | "pinned">;

interface AppDataContextValue {
  data: AppData;
  loading: boolean;
  addCourse: (course: NewCourse) => void;
  updateCourse: (id: string, course: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  addTask: (task: NewTask) => void;
  updateTask: (id: string, patch: Partial<Task>) => void;
  setTaskStatus: (id: string, status: TaskStatus) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  addEvent: (event: NewEvent) => void;
  updateEvent: (id: string, patch: Partial<AcademicEvent>) => void;
  deleteEvent: (id: string) => void;
  addNote: (note: NewNote) => string;
  updateNote: (id: string, patch: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  togglePinNote: (id: string) => void;
  addFocusSession: (session: Omit<FocusSession, "id" | "completedAt">) => void;
  addStudyMinutes: (minutes: number, date?: string) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  resetDemoData: () => void;
  clearAllData: () => void;
  importData: (data: AppData) => boolean;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

function loadData(): AppData {
  if (typeof window === "undefined") return createSeedData();
  try {
    const raw = window.localStorage.getItem(DATA_STORAGE_KEY);
    if (!raw) return createSeedData();
    const parsed = JSON.parse(raw) as AppData;
    if (!parsed || !Array.isArray(parsed.tasks) || !Array.isArray(parsed.courses)) {
      return createSeedData();
    }
    return {
      ...createSeedData(),
      ...parsed,
      settings: { ...createSeedData().settings, ...parsed.settings },
    };
  } catch {
    return createSeedData();
  }
}

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData | null>(null);

  useEffect(() => {
    setData(loadData());
  }, []);

  useEffect(() => {
    if (!data) return;
    try {
      window.localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Storage penuh atau diblokir — abaikan agar UI tetap berjalan.
    }
  }, [data]);

  const mutate = useCallback((updater: (current: AppData) => AppData) => {
    setData((current) => (current ? updater(current) : current));
  }, []);

  const value = useMemo<AppDataContextValue | null>(() => {
    if (!data) return null;

    const addTask = (task: NewTask) =>
      mutate((current) => ({
        ...current,
        tasks: [
          {
            ...task,
            id: uid("task"),
            createdAt: new Date().toISOString(),
            completedAt: task.status === "done" ? new Date().toISOString() : null,
          },
          ...current.tasks,
        ],
      }));

    const updateTask = (id: string, patch: Partial<Task>) =>
      mutate((current) => ({
        ...current,
        tasks: current.tasks.map((task) => {
          if (task.id !== id) return task;
          const next = { ...task, ...patch };
          if (patch.status === "done" && task.status !== "done") {
            next.progress = 100;
            next.completedAt = new Date().toISOString();
          }
          if (patch.status && patch.status !== "done" && task.status === "done") {
            next.completedAt = null;
            next.progress = patch.progress ?? 60;
          }
          return next;
        }),
      }));

    const setTaskStatus = (id: string, status: TaskStatus) =>
      updateTask(id, { status, progress: status === "done" ? 100 : status === "in-progress" ? 40 : 0 });

    return {
      data,
      loading: false,
      addCourse: (course) =>
        mutate((current) => ({
          ...current,
          courses: [...current.courses, { ...course, id: uid("course") }],
        })),
      updateCourse: (id, patch) =>
        mutate((current) => ({
          ...current,
          courses: current.courses.map((course) =>
            course.id === id ? { ...course, ...patch } : course,
          ),
        })),
      deleteCourse: (id) =>
        mutate((current) => ({
          ...current,
          courses: current.courses.filter((course) => course.id !== id),
          tasks: current.tasks.filter((task) => task.courseId !== id),
          events: current.events.filter((event) => event.courseId !== id),
          notes: current.notes.filter((note) => note.courseId !== id),
        })),
      addTask,
      updateTask,
      setTaskStatus,
      toggleTask: (id) => {
        const task = data.tasks.find((item) => item.id === id);
        if (!task) return;
        setTaskStatus(id, task.status === "done" ? "todo" : "done");
      },
      deleteTask: (id) =>
        mutate((current) => ({
          ...current,
          tasks: current.tasks.filter((task) => task.id !== id),
        })),
      addEvent: (event) =>
        mutate((current) => ({
          ...current,
          events: [...current.events, { ...event, id: uid("event") }],
        })),
      updateEvent: (id, patch) =>
        mutate((current) => ({
          ...current,
          events: current.events.map((event) =>
            event.id === id ? { ...event, ...patch } : event,
          ),
        })),
      deleteEvent: (id) =>
        mutate((current) => ({
          ...current,
          events: current.events.filter((event) => event.id !== id),
        })),
      addNote: (note) => {
        const id = uid("note");
        const timestamp = new Date().toISOString();
        mutate((current) => ({
          ...current,
          notes: [
            { ...note, id, pinned: false, createdAt: timestamp, updatedAt: timestamp },
            ...current.notes,
          ],
        }));
        return id;
      },
      updateNote: (id, patch) =>
        mutate((current) => ({
          ...current,
          notes: current.notes.map((note) =>
            note.id === id
              ? { ...note, ...patch, updatedAt: new Date().toISOString() }
              : note,
          ),
        })),
      deleteNote: (id) =>
        mutate((current) => ({
          ...current,
          notes: current.notes.filter((note) => note.id !== id),
        })),
      togglePinNote: (id) =>
        mutate((current) => ({
          ...current,
          notes: current.notes.map((note) =>
            note.id === id ? { ...note, pinned: !note.pinned } : note,
          ),
        })),
      addFocusSession: (session) => {
        const completedAt = new Date().toISOString();
        const dateKey = toDateKey(completedAt);
        mutate((current) => {
          const existing = current.studyDays.find((day) => day.date === dateKey);
          const minutes =
            session.mode === "focus" ? Math.max(1, Math.round(session.minutes)) : 0;
          return {
            ...current,
            focusSessions: [
              { ...session, id: uid("focus"), completedAt },
              ...current.focusSessions,
            ],
            studyDays: minutes
              ? existing
                ? current.studyDays.map((day) =>
                    day.date === dateKey
                      ? { ...day, minutes: day.minutes + minutes }
                      : day,
                  )
                : [...current.studyDays, { date: dateKey, minutes }]
              : current.studyDays,
          };
        });
      },
      addStudyMinutes: (minutes, date = toDateKey(new Date())) =>
        mutate((current) => {
          const existing = current.studyDays.find((day) => day.date === date);
          return {
            ...current,
            studyDays: existing
              ? current.studyDays.map((day) =>
                  day.date === date ? { ...day, minutes: Math.max(0, day.minutes + minutes) } : day,
                )
              : [...current.studyDays, { date, minutes: Math.max(0, minutes) }],
          };
        }),
      updateSettings: (patch) =>
        mutate((current) => ({
          ...current,
          settings: { ...current.settings, ...patch },
        })),
      resetDemoData: () => setData(createSeedData()),
      clearAllData: () =>
        mutate((current) => ({
          ...createSeedData(),
          courses: [],
          tasks: [],
          events: [],
          notes: [],
          focusSessions: [],
          studyDays: [],
          settings: current.settings,
        })),
      importData: (incoming) => {
        if (!incoming || !Array.isArray(incoming.tasks) || !Array.isArray(incoming.courses)) {
          return false;
        }
        setData({ ...createSeedData(), ...incoming, settings: { ...createSeedData().settings, ...incoming.settings } });
        return true;
      },
    };
  }, [data, mutate]);

  if (!value) return <AppLoading />;

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error("useAppData harus dipakai di dalam AppDataProvider");
  }
  return context;
}

function AppLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="relative flex size-12 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-xl border-2 border-primary/20 border-t-primary" />
          <span className="text-sm font-bold text-primary">KF</span>
        </div>
        <p className="text-sm text-muted-foreground">Menyiapkan ruang belajar kamu…</p>
      </div>
    </div>
  );
}
