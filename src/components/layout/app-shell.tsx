"use client";

import { useEffect, useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { PageTransition } from "@/components/layout/page-transition";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setCollapsed(window.localStorage.getItem("kampusflow:sidebar") === "collapsed");
  }, []);

  const toggleCollapsed = () => {
    setCollapsed((current) => {
      const next = !current;
      window.localStorage.setItem("kampusflow:sidebar", next ? "collapsed" : "expanded");
      return next;
    });
  };

  return (
    <TooltipProvider delayDuration={150}>
      <div className="min-h-screen bg-background">
        <Sidebar collapsed={collapsed} onToggle={toggleCollapsed} />
        <div
          className={cn(
            "flex min-h-screen flex-col transition-[padding] duration-300 ease-out",
            collapsed ? "lg:pl-[84px]" : "lg:pl-[264px]",
          )}
        >
          <Topbar />
          <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <PageTransition>{children}</PageTransition>
          </main>
          <footer className="border-t border-border/60 px-6 py-4 text-center text-xs text-muted-foreground">
            KampusFlow · Dibuat untuk mahasiswa Indonesia
          </footer>
        </div>
      </div>
    </TooltipProvider>
  );
}
