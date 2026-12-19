import Link from "next/link";
import { Logo } from "@/components/layout/logo";

export function Footer() {
  return (
    <footer className="bg-background py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <Logo href="/" />
          <p className="text-xs text-muted-foreground">
            Intelligent customer support & AI Resolution Copilot.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
          <Link href="/admin" className="hover:text-foreground transition-colors">
            Admin Dashboard
          </Link>
          <Link
            href="/admin/inbox"
            className="hover:text-foreground transition-colors"
          >
            Smart Inbox
          </Link>
          <Link href="/portal" className="hover:text-foreground transition-colors">
            Customer Portal
          </Link>
          <Link href="/login" className="hover:text-foreground transition-colors">
            Sign In
          </Link>
        </div>
      </div>
    </footer>
  );
}
