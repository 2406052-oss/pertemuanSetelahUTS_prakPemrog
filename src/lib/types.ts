export type Priority = "low" | "medium" | "high";
export type TaskStatus = "todo" | "in-progress" | "done";
export type EventType = "exam" | "presentation" | "assignment" | "activity";
export type CourseColor =
  | "indigo"
  | "violet"
  | "sky"
  | "emerald"
  | "amber"
  | "rose"
  | "cyan"
  | "fuchsia";

export type FocusMode = "focus" | "short-break" | "long-break";

export interface Course {
  id: string;
  name: string;
  code: string;
  lecturer: string;
  room: string;
  /** 1 = Senin ... 7 = Minggu */
  day: number;
  startTime: string;
  endTime: string;
  color: CourseColor;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  courseId: string;
  dueDate: string;
  priority: Priority;
  status: TaskStatus;
  progress: number;
  notes: string;
  createdAt: string;
  completedAt?: string | null;
}

export interface AcademicEvent {
  id: string;
  title: string;
  type: EventType;
  date: string;
  startTime: string;
  endTime: string;
  courseId?: string;
  description: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  courseId: string;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FocusSession {
  id: string;
  activity: string;
  mode: FocusMode;
  minutes: number;
  courseId?: string;
  completedAt: string;
}

export interface StudyDay {
  /** yyyy-MM-dd */
  date: string;
  minutes: number;
}

export interface Settings {
  name: string;
  email: string;
  university: string;
  major: string;
  semester: number;
  focusMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  dailyGoalMinutes: number;
  notifications: boolean;
  sound: boolean;
}

export interface AppData {
  version: number;
  courses: Course[];
  tasks: Task[];
  events: AcademicEvent[];
  notes: Note[];
  focusSessions: FocusSession[];
  studyDays: StudyDay[];
  settings: Settings;
}

export interface AuthUser {
  name: string;
  email: string;
  role: "mahasiswa";
}

export interface StoredAccount extends AuthUser {
  password: string;
}
