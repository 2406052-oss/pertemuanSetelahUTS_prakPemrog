"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { differenceInCalendarDays, parseISO } from "date-fns";
import {
  Bell,
  CalendarClock,
  ChevronRight,
  CircleUserRound,
  FileText,
  LogOut,
  Menu,
  Search,
  Settings,
  Timer,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileSidebar } from "@/components/layout/mobile-sidebar";
import { NAV_ITEMS } from "@/components/layout/nav-config";
import { useAppData } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { EVENT_TYPES } from "@/lib/constants";
import { formatDate, getDueMeta } from "@/lib/date";
import { cn, initials } from "@/lib/utils";

export function Topbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const current = NAV_ITEMS.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Buka menu navigasi"
        >
          <Menu className="size-5" />
        </Button>

        <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-sm md:flex">
          <span className="text-muted-foreground">KampusFlow</span>
          <ChevronRight className="size-3.5 text-muted-foreground/50" />
          <span className="font-medium text-foreground">{current?.label ?? "Overview"}</span>
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-1.5">
          <GlobalSearch />
          <ThemeToggle />
          <Notifications />
          <div className="mx-1 hidden h-6 w-px bg-border sm:block" />
          <ProfileMenu />
        </div>
      </div>

      <MobileSidebar open={mobileOpen} onOpenChange={setMobileOpen} />
    </header>
  );
}

function GlobalSearch() {
  const { data } = useAppData();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (event.key === "Escape") {
        setQuery("");
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return { tasks: [], notes: [], courses: [] };
    return {
      tasks: data.tasks
        .filter(
          (task) =>
            task.title.toLowerCase().includes(term) ||
            task.description.toLowerCase().includes(term),
        )
        .slice(0, 4),
      notes: data.notes
        .filter(
          (note) =>
            note.title.toLowerCase().includes(term) ||
            note.content.toLowerCase().includes(term),
        )
        .slice(0, 3),
      courses: data.courses
        .filter(
          (course) =>
            course.name.toLowerCase().includes(term) ||
            course.lecturer.toLowerCase().includes(term),
        )
        .slice(0, 3),
    };
  }, [data, query]);

  const hasResults =
    results.tasks.length + results.notes.length + results.courses.length > 0;

  const go = (href: string) => {
    setQuery("");
    setOpen(false);
    router.push(href);
  };

  return (
    <Popover open={open && query.trim().length > 0} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <div className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            placeholder="Cari tugas, catatan…"
            aria-label="Cari di KampusFlow"
            className="h-9 w-44 border-transparent bg-muted pl-9 pr-12 text-sm shadow-none transition-all placeholder:text-muted-foreground/70 focus-visible:w-64 focus-visible:bg-card lg:w-56 lg:focus-visible:w-72"
          />
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-border bg-card px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground md:block">
            ⌘K
          </kbd>
        </div>
      </PopoverAnchor>
      <PopoverContent
        align="end"
        className="w-[360px] p-2"
        onOpenAutoFocus={(event) => event.preventDefault()}
      >
        {!hasResults ? (
          <div className="px-3 py-6 text-center">
            <p className="text-sm font-medium">Tidak ada hasil untuk “{query}”</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Coba kata kunci lain atau buat tugas baru.
            </p>
          </div>
        ) : (
          <div className="max-h-80 overflow-y-auto">
            {results.tasks.length > 0 ? (
              <div className="mb-1">
                <p className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Tugas
                </p>
                {results.tasks.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => go("/tugas")}
                    className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left text-sm transition-colors hover:bg-muted"
                  >
                    <CircleUserRound className="size-4 shrink-0 text-primary" />
                    <span className="flex-1 truncate">{task.title}</span>
                    <span className="shrink-0 text-[11px] text-muted-foreground">
                      {getDueMeta(task.dueDate, task.status).label}
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
            {results.notes.length > 0 ? (
              <div className="mb-1">
                <p className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Catatan
                </p>
                {results.notes.map((note) => (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => go("/catatan")}
                    className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left text-sm transition-colors hover:bg-muted"
                  >
                    <FileText className="size-4 shrink-0 text-violet-500" />
                    <span className="truncate">{note.title}</span>
                  </button>
                ))}
              </div>
            ) : null}
            {results.courses.length > 0 ? (
              <div>
                <p className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Mata kuliah
                </p>
                {results.courses.map((course) => (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => go("/jadwal")}
                    className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left text-sm transition-colors hover:bg-muted"
                  >
                    <CalendarClock className="size-4 shrink-0 text-sky-500" />
                    <span className="truncate">{course.name}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

function Notifications() {
  const { data } = useAppData();
  const now = new Date();

  const upcomingTasks = data.tasks
    .filter((task) => task.status !== "done")
    .filter((task) => {
      const diff = differenceInCalendarDays(parseISO(task.dueDate), now);
      return diff >= -7 && diff <= 3;
    })
    .sort((a, b) => parseISO(a.dueDate).getTime() - parseISO(b.dueDate).getTime());

  const upcomingEvents = data.events
    .filter((event) => {
      const diff = differenceInCalendarDays(parseISO(event.date), now);
      return diff >= 0 && diff <= 7;
    })
    .slice(0, 2);

  const count = upcomingTasks.length + upcomingEvents.length;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifikasi">
          <Bell className="size-[18px]" />
          {count > 0 ? (
            <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground ring-2 ring-background">
              {count > 9 ? "9+" : count}
            </span>
          ) : null}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[340px] p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="text-sm font-semibold">Notifikasi</p>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
            {count} baru
          </span>
        </div>
        <div className="max-h-80 overflow-y-auto p-1">
          {count === 0 ? (
            <div className="px-4 py-8 text-center">
              <Timer className="mx-auto mb-2 size-5 text-muted-foreground" />
              <p className="text-sm font-medium">Semua beres!</p>
              <p className="text-xs text-muted-foreground">
                Belum ada deadline dalam waktu dekat.
              </p>
            </div>
          ) : (
            <>
              {upcomingTasks.map((task) => {
                const meta = getDueMeta(task.dueDate);
                return (
                  <DropdownMenuItem key={task.id} asChild className="items-start py-2.5">
                    <Link href="/tugas">
                      <span
                        className={cn(
                          "mt-1 size-2 shrink-0 rounded-full",
                          meta.tone === "overdue"
                            ? "bg-rose-500"
                            : meta.tone === "today"
                              ? "bg-orange-500"
                              : "bg-amber-500",
                        )}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">{task.title}</span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">
                          {meta.label} · {data.courses.find((c) => c.id === task.courseId)?.name ?? "Tanpa mata kuliah"}
                        </span>
                      </span>
                    </Link>
                  </DropdownMenuItem>
                );
              })}
              {upcomingEvents.map((event) => (
                <DropdownMenuItem key={event.id} asChild className="items-start py-2.5">
                  <Link href="/kalender">
                    <span className={cn("mt-1 size-2 shrink-0 rounded-full", EVENT_TYPES[event.type].dot)} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{event.title}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {EVENT_TYPES[event.type].label} · {formatDate(event.date, "d MMM")}
                      </span>
                    </span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </>
          )}
        </div>
        <div className="border-t border-border p-1">
          <DropdownMenuItem asChild>
            <Link href="/tugas" className="justify-center text-xs font-medium text-primary">
              Lihat semua tugas
            </Link>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ProfileMenu() {
  const { data } = useAppData();
  const { user, logout } = useAuth();
  const router = useRouter();
  const name = data.settings.name || user?.name || "Mahasiswa";
  const email = data.settings.email || user?.email || "";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex items-center gap-2 rounded-full pl-0.5 outline-none transition focus-visible:ring-2 focus-visible:ring-ring sm:rounded-lg sm:p-1 sm:pr-2 sm:hover:bg-muted"
          aria-label="Menu profil"
        >
          <Avatar className="size-8 border border-border">
            <AvatarFallback>{initials(name)}</AvatarFallback>
          </Avatar>
          <span className="hidden min-w-0 text-left sm:block">
            <span className="block truncate text-xs font-semibold leading-tight">{name}</span>
            <span className="block text-[10px] text-muted-foreground">Mahasiswa</span>
          </span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="font-normal">
          <p className="truncate text-sm font-semibold text-foreground">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/pengaturan">
            <Settings /> Pengaturan
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/statistik">
            <Timer /> Statistik belajar
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-rose-600 focus:bg-rose-500/10 focus:text-rose-600 dark:text-rose-400"
          onClick={() => {
            logout();
            router.replace("/");
          }}
        >
          <LogOut /> Keluar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
