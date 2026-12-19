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
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 6.5C4 5.11929 5.11929 4 6.5 4H13.5C17.0899 4 20 6.91015 20 10.5C20 14.0899 17.0899 17 13.5 17H9.5L5.5 20.5V16.2C4.57644 15.1342 4 13.7438 4 12.2V6.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="10.5" r="1.25" fill="currentColor" />
          <circle cx="14.5" cy="10.5" r="1.25" fill="currentColor" />
        </svg>
      </span>
      {!collapsed && (
        <span className="text-[15px] font-semibold tracking-tight">
          Resolve<span className="text-primary">AI</span>
        </span>
      )}
    </Link>
  );
}
