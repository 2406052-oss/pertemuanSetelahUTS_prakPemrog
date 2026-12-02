"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Flame } from "lucide-react";
import { NAV_ITEMS } from "@/components/layout/nav-config";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";
import { useAppData } from "@/lib/store";
import { toDateKey } from "@/lib/date";
import { cn, initials } from "@/lib/utils";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-border bg-sidebar transition-[width] duration-300 ease-out lg:flex",
        collapsed ? "w-[84px]" : "w-[264px]",
      )}
    >
      <div
        className={cn(
          "flex h-16 items-center border-b border-border px-5",
          collapsed ? "justify-center px-0" : "justify-between",
        )}
      >
        <Logo href="/dashboard" compact={collapsed} />
        {!collapsed ? (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onToggle}
            aria-label="Ciutkan sidebar"
            className="text-muted-foreground"
          >
            <ChevronLeft className="size-4" />
          </Button>
        ) : null}
      </div>

      <SidebarNav collapsed={collapsed} layoutId="desktop-nav-indicator" />

      <div className="mt-auto border-t border-border p-3">
        {collapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="mx-auto" onClick={onToggle} aria-label="Buka sidebar">
                <ChevronRight className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Buka sidebar</TooltipContent>
          </Tooltip>
        ) : (
          <DailyFocusCard />
        )}
        {!collapsed ? <ProfileCard /> : null}
      </div>
    </aside>
  );
}

export function SidebarNav({
  collapsed = false,
  layoutId,
  onNavigate,
}: {
  collapsed?: boolean;
  layoutId: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const groups = ["Ruang belajar", "Produktivitas"] as const;

  return (
    <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Navigasi utama">
      {groups.map((group) => (
        <div key={group} className="mb-4 last:mb-0">
          {!collapsed ? (
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/70">
              {group}
            </p>
          ) : (
            <div className="mx-auto mb-3 h-px w-6 bg-border" />
          )}
          <ul className="space-y-0.5">
            {NAV_ITEMS.filter((item) => item.group === group).map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;
              const content = (
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors duration-200",
                    active
                      ? "text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    collapsed && "justify-center px-0",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId={layoutId}
                      className="absolute inset-0 rounded-lg border border-primary/15 bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <Icon
                    className={cn(
                      "relative size-[18px] shrink-0 transition-transform duration-200 group-hover:scale-105",
                      active ? "text-primary" : "",
                    )}
                    strokeWidth={active ? 2.2 : 1.9}
                  />
                  {!collapsed ? <span className="relative truncate">{item.label}</span> : null}
                  {!collapsed && item.href === "/tugas" ? <TaskBadge /> : null}
                </Link>
              );

              if (!collapsed) return <li key={item.href}>{content}</li>;

              return (
                <li key={item.href}>
                  <Tooltip>
                    <TooltipTrigger asChild>{content}</TooltipTrigger>
                    <TooltipContent side="right">{item.label}</TooltipContent>
                  </Tooltip>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function TaskBadge() {
  const { data } = useAppData();
  const pending = data.tasks.filter((task) => task.status !== "done").length;
  if (pending === 0) return null;
  return (
    <span className="relative ml-auto rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
      {pending}
    </span>
  );
}

function DailyFocusCard() {
  const { data } = useAppData();
  const today = data.studyDays.find((day) => day.date === toDateKey(new Date()));
  const minutes = today?.minutes ?? 0;
  const goal = data.settings.dailyGoalMinutes || 120;
  const percent = Math.min(100, Math.round((minutes / goal) * 100));

  return (
    <div className="mb-3 rounded-xl border border-border bg-gradient-to-br from-primary/[0.07] to-transparent p-3.5">
      <div className="flex items-center gap-2">
        <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Flame className="size-4" />
        </span>
        <div>
          <p className="text-xs font-semibold text-foreground">Target belajar harian</p>
          <p className="text-[11px] text-muted-foreground">
            {minutes} dari {goal} menit
          </p>
        </div>
      </div>
      <Progress value={percent} className="mt-2.5 h-1.5" />
      <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
        <span>{percent}% tercapai</span>
        <Link href="/fokus" className="font-semibold text-primary hover:underline">
          Mulai fokus
        </Link>
      </div>
    </div>
  );
}

function ProfileCard() {
  const { data } = useAppData();
  const { settings } = data;

  return (
    <Link
      href="/pengaturan"
      className="flex items-center gap-2.5 rounded-lg px-2 py-2 transition-colors hover:bg-muted"
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
        {initials(settings.name || "Mahasiswa")}
      </span>
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold text-foreground">
          {settings.name || "Mahasiswa"}
        </p>
        <p className="truncate text-[11px] text-muted-foreground">
          {settings.major || "Mahasiswa"} · Smt {settings.semester}
        </p>
      </div>
    </Link>
  );
}
