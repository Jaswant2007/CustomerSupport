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
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-[60px] max-w-6xl items-center justify-between px-4 sm:px-6 gap-3">
        <Logo href="/" />

        <nav className="hidden md:flex items-center gap-6" aria-label="Main">
          <a
            href="#features"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
          >
            {t.nav.features}
          </a>
          <a
            href="#how-it-works"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
          >
            {t.nav.howItWorks}
          </a>
          <a
            href="#faq"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
          >
            {t.nav.faq}
          </a>
          <Link
            href="/portal"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
          >
            {t.nav.customerPortal}
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <LanguageSelector />
          <ThemeToggle className="min-h-[44px] min-w-[44px]" />
          <Link href="/login">
            <Button variant="ghost" className="min-h-[44px]">
              {t.nav.signIn}
            </Button>
          </Link>
          <Link href="/admin/inbox">
            <Button className="min-h-[44px]">{t.landing.primaryCta}</Button>
          </Link>
        </div>

        <div className="flex md:hidden items-center gap-1.5">
          <LanguageSelector />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            className="min-h-[44px] min-w-[44px]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden space-y-2">
          <a
            href="#features"
            onClick={() => setOpen(false)}
            className="flex min-h-[44px] items-center rounded-md px-3 text-sm text-muted-foreground hover:bg-accent"
          >
            {t.nav.features}
          </a>
          <a
            href="#how-it-works"
            onClick={() => setOpen(false)}
            className="flex min-h-[44px] items-center rounded-md px-3 text-sm text-muted-foreground hover:bg-accent"
          >
            {t.nav.howItWorks}
          </a>
          <a
            href="#faq"
            onClick={() => setOpen(false)}
            className="flex min-h-[44px] items-center rounded-md px-3 text-sm text-muted-foreground hover:bg-accent"
          >
            {t.nav.faq}
          </a>
          <Link
            href="/portal"
            onClick={() => setOpen(false)}
            className="flex min-h-[44px] items-center rounded-md px-3 text-sm text-muted-foreground hover:bg-accent"
          >
            {t.nav.customerPortal}
          </Link>
          <div className="flex items-center gap-2 pt-2 border-t border-border">
            <Link href="/login" className="flex-1">
              <Button variant="outline" className="w-full min-h-[44px]">
                {t.nav.signIn}
              </Button>
            </Link>
            <Link href="/admin/inbox" className="flex-1">
              <Button className="w-full min-h-[44px]">
                {t.landing.primaryCta}
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
