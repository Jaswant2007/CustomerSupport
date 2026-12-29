import Link from "next/link";
import { MessagesSquare } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  href?: string;
  collapsed?: boolean;
  className?: string;
}

export function Logo({ href = "/", collapsed = false, className }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 font-semibold tracking-tight text-foreground select-none",
        className
      )}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-xs">
        <MessagesSquare className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
      </span>
      {!collapsed && (
        <span className="text-[15px] font-semibold tracking-tight">Orvexa</span>
      )}
    </Link>
  );
}
