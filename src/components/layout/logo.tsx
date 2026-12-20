import Link from "next/link";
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
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-xs">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="2.2" />
          <path
            d="M15.5 15.5L19.5 19.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {!collapsed && (
        <span className="text-[15px] font-semibold tracking-tight">Orvexa</span>
      )}
    </Link>
  );
}
