"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LanguageSelector } from "@/components/layout/language-selector";
import { Button } from "@/components/ui/button";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const { t } = useOrvexaStore();

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 gap-3">
        <Logo href="/" />

        <nav className="hidden md:flex items-center gap-6">
          <a
            href="#features"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {t.nav.features}
          </a>
          <a
            href="#how-it-works"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {t.nav.howItWorks}
          </a>
          <Link
            href="/portal"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {t.nav.customerPortal}
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <LanguageSelector />
          <ThemeToggle />
          <Link href="/login">
            <Button variant="ghost" size="sm">
              {t.nav.signIn}
            </Button>
          </Link>
          <Link href="/register">
            <Button size="sm">{t.nav.getStarted}</Button>
          </Link>
        </div>

        <div className="flex md:hidden items-center gap-1.5">
          <LanguageSelector />
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden space-y-3">
          <div className="flex flex-col space-y-2">
            <a
              href="#features"
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-accent"
            >
              {t.nav.features}
            </a>
            <a
              href="#how-it-works"
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-accent"
            >
              {t.nav.howItWorks}
            </a>
            <Link
              href="/portal"
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-accent"
            >
              {t.nav.customerPortal}
            </Link>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-border">
            <Link href="/login" className="flex-1">
              <Button variant="outline" size="sm" className="w-full">
                {t.nav.signIn}
              </Button>
            </Link>
            <Link href="/register" className="flex-1">
              <Button size="sm" className="w-full">
                {t.nav.getStarted}
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
