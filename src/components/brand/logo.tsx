import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  href = "/",
  compact = false,
}: {
  className?: string;
  href?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="KampusFlow — beranda"
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/30 transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105">
        <GraduationCap className="size-5" strokeWidth={2.2} />
      </span>
      {!compact ? (
        <span className="text-[17px] font-bold tracking-tight text-foreground">
          Kampus<span className="text-primary">Flow</span>
        </span>
      ) : null}
    </Link>
  );
}
