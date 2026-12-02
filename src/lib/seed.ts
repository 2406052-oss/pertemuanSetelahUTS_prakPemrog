import { addDays, format, setHours, setMinutes, subDays } from "date-fns";
import type {
  AcademicEvent,
  AppData,
  Course,
  FocusSession,
  Note,
  StudyDay,
  Task,
} from "@/lib/types";
import { DEMO_EMAIL } from "@/lib/constants";

const now = new Date();

function at(daysFromToday: number, hour = 23, minute = 59) {
  return setMinutes(setHours(addDays(now, daysFromToday), hour), minute).toISOString();
}

function daysAgoIso(days: number, hour = 19, minute = 30) {
  return setMinutes(setHours(subDays(now, days), hour), minute).toISOString();
}

const courses: Course[] = [
  {
    id: "course-web",
    name: "Pemrograman Web",
    code: "IF2101",
    lecturer: "Dr. Andi Wijaya, M.Kom.",
    room: "Lab RPL 2",
    day: 1,
    startTime: "08:00",
    endTime: "10:30",
    color: "indigo",
  },
  {
    id: "course-db",
    name: "Basis Data",
    code: "IF2102",
    lecturer: "Lestari Handayani, M.Kom.",
    room: "Ruang B.201",
    day: 1,
    startTime: "13:00",
    endTime: "15:30",
    color: "sky",
  },
  {
    id: "course-ds",
    name: "Struktur Data",
    code: "IF2103",
    lecturer: "Rangga Saputra, M.T.",
    room: "Lab Algoritma",
    day: 2,
    startTime: "09:00",
    endTime: "11:30",
    color: "emerald",
  },
  {
    id: "course-imk",
    name: "Interaksi Manusia Komputer",
    code: "IF2104",
    lecturer: "Nadia Puspita, M.Kom.",
    room: "Ruang C.104",
    day: 3,
    startTime: "10:00",
    endTime: "12:30",
    color: "violet",
  },
  {
    id: "course-stat",
    name: "Statistika Terapan",
    code: "IF2105",
    lecturer: "Dedi Kurniawan, M.Si.",
    room: "Ruang A.302",
    day: 4,
    startTime: "08:00",
    endTime: "10:30",
    color: "amber",
  },
  {
    id: "course-net",
    name: "Jaringan Komputer",
    code: "IF2106",
    lecturer: "Fajar Nugroho, M.T.",
    room: "Lab Jaringan",
    day: 5,
    startTime: "13:00",
    endTime: "15:30",
    color: "rose",
  },
];

const tasks: Task[] = [
  {
    id: "task-1",
    title: "Kuis Basis Data: Normalisasi",
    description:
      "Kuis materi normalisasi hingga bentuk 3NF. Bawa kartu ujian dan alat tulis.",
    courseId: "course-db",
    dueDate: at(0, 23, 59),
    priority: "high",
    status: "todo",
    progress: 20,
    notes: "Pelajari studi kasus rental mobil dan perpustakaan.",
    createdAt: daysAgoIso(4),
  },
  {
    id: "task-2",
    title: "Laporan Praktikum Struktur Data",
    description:
      "Susun laporan implementasi linked list dan stack dalam bahasa C++ beserta analisis kompleksitas.",
    courseId: "course-ds",
    dueDate: daysAgoIso(1, 21, 0),
    priority: "high",
    status: "in-progress",
    progress: 55,
    notes: "Tinggal bagian pengujian dan kesimpulan.",
    createdAt: daysAgoIso(7),
  },
  {
    id: "task-3",
    title: "Redesign Aplikasi Kantin Kampus",
    description:
      "Buat high-fidelity prototype di Figma untuk aplikasi pemesanan kantin, lengkap dengan user flow dan usability testing singkat.",
    courseId: "course-imk",
    dueDate: at(2, 23, 59),
    priority: "high",
    status: "in-progress",
    progress: 70,
    notes: "Feedback dosen: perjelas state keranjang kosong.",
    createdAt: daysAgoIso(9),
  },
  {
    id: "task-4",
    title: "Presentasi User Persona",
    description:
      "Siapkan 8 slide presentasi hasil riset user persona mahasiswa baru.",
    courseId: "course-imk",
    dueDate: at(4, 10, 0),
    priority: "medium",
    status: "todo",
    progress: 10,
    notes: "Kelompok 3 — pembagian slide sudah dibagikan.",
    createdAt: daysAgoIso(5),
  },
  {
    id: "task-5",
    title: "Latihan Soal Regresi Linear",
    description:
      "Kerjakan 10 soal regresi linear sederhana dan interpretasikan koefisien determinasi.",
    courseId: "course-stat",
    dueDate: at(6, 23, 59),
    priority: "medium",
    status: "todo",
    progress: 0,
    notes: "",
    createdAt: daysAgoIso(2),
  },
  {
    id: "task-6",
    title: "Resume Materi Routing Dinamis",
    description:
      "Rangkum materi OSPF, RIP, dan konfigurasi routing dinamis dalam bentuk catatan ringkas.",
    courseId: "course-net",
    dueDate: at(1, 23, 59),
    priority: "low",
    status: "in-progress",
    progress: 80,
    notes: "",
    createdAt: daysAgoIso(3),
  },
  {
    id: "task-7",
    title: "Landing Page Portfolio Pribadi",
    description:
      "Buat landing page responsive menggunakan Next.js dan Tailwind CSS, deploy ke Vercel.",
    courseId: "course-web",
    dueDate: at(8, 23, 59),
    priority: "medium",
    status: "todo",
    progress: 0,
    notes: "Gunakan desain minimalis, fokus pada studi kasus.",
    createdAt: daysAgoIso(1),
  },
  {
    id: "task-8",
    title: "Studi Kasus Query Lanjutan",
    description:
      "Selesaikan 8 query SQL dengan JOIN, subquery, dan window function.",
    courseId: "course-db",
    dueDate: daysAgoIso(3, 16, 0),
    priority: "medium",
    status: "done",
    progress: 100,
    notes: "",
    createdAt: daysAgoIso(8),
    completedAt: daysAgoIso(3, 15, 20),
  },
  {
    id: "task-9",
    title: "Wireframe Aplikasi Mobile",
    description:
      "Buat wireframe low-fidelity untuk tiga fitur utama aplikasi mobile.",
    courseId: "course-imk",
    dueDate: daysAgoIso(4, 23, 59),
    priority: "low",
    status: "done",
    progress: 100,
    notes: "",
    createdAt: daysAgoIso(10),
    completedAt: daysAgoIso(4, 20, 10),
  },
  {
    id: "task-10",
    title: "Latihan Array dan Sorting",
    description:
      "Implementasikan bubble sort, selection sort, dan merge sort lalu bandingkan performanya.",
    courseId: "course-ds",
    dueDate: daysAgoIso(2, 23, 59),
    priority: "medium",
    status: "done",
    progress: 100,
    notes: "",
    createdAt: daysAgoIso(6),
    completedAt: daysAgoIso(2, 22, 5),
  },
];

const events: AcademicEvent[] = [
  {
    id: "event-1",
    title: "Presentasi Proyek IMK",
    type: "presentation",
    date: format(addDays(now, 4), "yyyy-MM-dd"),
    startTime: "10:00",
    endTime: "12:30",
    courseId: "course-imk",
    description: "Presentasi kelompok 3 di Ruang C.104.",
  },
  {
    id: "event-2",
    title: "Kuis Basis Data",
    type: "exam",
    date: format(addDays(now, 0), "yyyy-MM-dd"),
    startTime: "13:00",
    endTime: "15:30",
    courseId: "course-db",
    description: "Kuis normalisasi, ruang B.201.",
  },
  {
    id: "event-3",
    title: "Deadline Laporan Praktikum",
    type: "assignment",
    date: format(addDays(now, 2), "yyyy-MM-dd"),
    startTime: "23:59",
    endTime: "23:59",
    courseId: "course-ds",
    description: "Upload laporan ke LMS paling lambat pukul 23.59.",
  },
  {
    id: "event-4",
    title: "Seminar Nasional Teknologi",
    type: "activity",
    date: format(addDays(now, 7), "yyyy-MM-dd"),
    startTime: "08:30",
    endTime: "12:00",
    description: "Seminar di Auditorium Gedung A, pendaftaran gratis untuk mahasiswa.",
  },
  {
    id: "event-5",
    title: "Ujian Tengah Semester Statistika",
    type: "exam",
    date: format(addDays(now, 12), "yyyy-MM-dd"),
    startTime: "08:00",
    endTime: "10:00",
    courseId: "course-stat",
    description: "Materi pertemuan 1–7, membawa kalkulator scientific.",
  },
  {
    id: "event-6",
    title: "Demo Day Proyek Web",
    type: "presentation",
    date: format(addDays(now, 9), "yyyy-MM-dd"),
    startTime: "13:00",
    endTime: "16:00",
    courseId: "course-web",
    description: "Demo aplikasi final di Lab RPL 2.",
  },
];

const notes: Note[] = [
  {
    id: "note-1",
    title: "Normalisasi Basis Data — Ringkasan",
    courseId: "course-db",
    pinned: true,
    content: `# Normalisasi Basis Data

Tujuan: mengurangi redundansi dan anomali data.

## 1NF
- Setiap kolom berisi nilai atomik.
- Tidak ada repeating group.

## 2NF
- Sudah 1NF dan tidak ada **partial dependency**.

## 3NF
- Sudah 2NF dan tidak ada **transitive dependency**.

## Contoh cepat
- Tabel \`mahasiswa(nim, nama, kode_mk, nama_mk)\` melanggar 2NF.
- Pisahkan menjadi \`mahasiswa\` dan \`mata_kuliah\`.`,
    createdAt: daysAgoIso(3, 20, 15),
    updatedAt: daysAgoIso(1, 19, 40),
  },
  {
    id: "note-2",
    title: "Prinsip Heuristik Nielsen",
    courseId: "course-imk",
    pinned: true,
    content: `# 10 Heuristik Usability

1. *Visibility of system status* — beri umpan balik yang jelas.
2. *Match between system and real world* — gunakan bahasa pengguna.
3. *User control and freedom* — sediakan undo dan cancel.
4. *Consistency and standards* — pola yang konsisten.
5. *Error prevention* — cegah error sebelum terjadi.
6. *Recognition over recall* — tampilkan opsi, jangan andalkan ingatan.
7. *Flexibility and efficiency* — shortcut untuk pengguna mahir.
8. *Aesthetic and minimalist design* — singkirkan informasi yang tidak perlu.
9. *Help users recognize and recover from errors* — pesan error yang manusiawi.
10. *Help and documentation* — bantuan mudah ditemukan.`,
    createdAt: daysAgoIso(8, 14, 10),
    updatedAt: daysAgoIso(8, 14, 10),
  },
  {
    id: "note-3",
    title: "Routing Dinamis & Konfigurasi OSPF",
    courseId: "course-net",
    pinned: false,
    content: `# Routing Dinamis

## OSPF
- Menggunakan algoritma **Dijkstra (Shortest Path First)**.
- Metric berupa *cost* berbasis bandwidth.
- Area 0 sebagai backbone.

## Konfigurasi dasar Cisco
\`\`\`
router ospf 1
 network 192.168.10.0 0.0.0.255 area 0
\`\`\`

## Catatan
RIP memakai hop count (maks 15), OSPF lebih cocok untuk jaringan kampus yang besar.`,
    createdAt: daysAgoIso(5, 9, 25),
    updatedAt: daysAgoIso(2, 21, 5),
  },
  {
    id: "note-4",
    title: "Statistika: Ukuran Pemusatan",
    courseId: "course-stat",
    pinned: false,
    content: `# Ukuran Pemusatan Data

- **Mean**: rata-rata, sensitif terhadap outlier.
- **Median**: nilai tengah, lebih tahan outlier.
- **Modus**: nilai paling sering muncul.

Rumus mean data berkelompok:
x̄ = Σ(fi · xi) / Σfi

Ingat: kuartil membagi data menjadi 4 bagian sama besar.`,
    createdAt: daysAgoIso(6, 16, 0),
    updatedAt: daysAgoIso(6, 16, 0),
  },
];

const focusSessions: FocusSession[] = [
  {
    id: "focus-1",
    activity: "Revisi normalisasi 3NF",
    mode: "focus",
    minutes: 25,
    courseId: "course-db",
    completedAt: daysAgoIso(1, 19, 30),
  },
  {
    id: "focus-2",
    activity: "Desain prototype Figma",
    mode: "focus",
    minutes: 25,
    courseId: "course-imk",
    completedAt: daysAgoIso(1, 20, 10),
  },
  {
    id: "focus-3",
    activity: "Implementasi merge sort",
    mode: "focus",
    minutes: 25,
    courseId: "course-ds",
    completedAt: daysAgoIso(2, 16, 45),
  },
  {
    id: "focus-4",
    activity: "Latihan SQL JOIN",
    mode: "focus",
    minutes: 50,
    courseId: "course-db",
    completedAt: daysAgoIso(3, 15, 0),
  },
  {
    id: "focus-5",
    activity: "Membaca modul routing",
    mode: "focus",
    minutes: 25,
    courseId: "course-net",
    completedAt: daysAgoIso(4, 20, 0),
  },
  {
    id: "focus-6",
    activity: "Review materi statistika",
    mode: "focus",
    minutes: 25,
    courseId: "course-stat",
    completedAt: daysAgoIso(6, 18, 30),
  },
];

const studyPattern = [95, 130, 75, 160, 110, 45, 85, 140, 120, 65, 170, 100, 60, 90];

const studyDays: StudyDay[] = studyPattern.map((minutes, index) => ({
  date: format(subDays(now, studyPattern.length - 1 - index), "yyyy-MM-dd"),
  minutes,
}));

export function createSeedData(): AppData {
  return {
    version: 1,
    courses: structuredClone(courses),
    tasks: structuredClone(tasks),
    events: structuredClone(events),
    notes: structuredClone(notes),
    focusSessions: structuredClone(focusSessions),
    studyDays: structuredClone(studyDays),
    settings: {
      name: "Raka Pratama",
      email: DEMO_EMAIL,
      university: "Universitas Brawijaya",
      major: "Sistem Informasi",
      semester: 4,
      focusMinutes: 25,
      shortBreakMinutes: 5,
      longBreakMinutes: 15,
      dailyGoalMinutes: 120,
      notifications: true,
      sound: true,
    },
  };
}

export function emptyData(): AppData {
  return {
    version: 1,
    courses: [],
    tasks: [],
    events: [],
    notes: [],
    focusSessions: [],
    studyDays: [],
    settings: {
      name: "",
      email: "",
      university: "",
      major: "",
      semester: 1,
      focusMinutes: 25,
      shortBreakMinutes: 5,
      longBreakMinutes: 15,
      dailyGoalMinutes: 120,
      notifications: true,
      sound: true,
    },
  };
}
