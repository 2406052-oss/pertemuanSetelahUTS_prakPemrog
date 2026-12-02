"use client";

import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Logo } from "@/components/brand/logo";
import { SidebarNav } from "@/components/layout/sidebar";
import { useAppData } from "@/lib/store";
import { initials } from "@/lib/utils";

export function MobileSidebar({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { data } = useAppData();
  const { settings } = data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="left-0 top-0 h-dvh max-h-dvh w-[286px] max-w-[85vw] translate-x-0 translate-y-0 flex-col gap-0 rounded-none rounded-r-2xl border-y-0 border-l-0 p-0 data-[state=closed]:scale-100">
        <DialogHeader className="flex h-16 flex-row items-center border-b border-border px-5">
          <DialogTitle className="sr-only">Navigasi KampusFlow</DialogTitle>
          <DialogDescription className="sr-only">
            Pilih halaman yang ingin kamu buka.
          </DialogDescription>
          <Logo href="/dashboard" />
        </DialogHeader>
        <SidebarNav layoutId="mobile-nav-indicator" onNavigate={() => onOpenChange(false)} />
        <div className="border-t border-border p-3">
          <Link
            href="/pengaturan"
            onClick={() => onOpenChange(false)}
            className="flex items-center gap-2.5 rounded-lg px-2 py-2 transition-colors hover:bg-muted"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
              {initials(settings.name || "Mahasiswa")}
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold">{settings.name || "Mahasiswa"}</p>
              <p className="truncate text-[11px] text-muted-foreground">{settings.university}</p>
            </div>
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}
