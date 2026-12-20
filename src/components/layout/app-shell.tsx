"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  ArrowLeftRight,
  Building2,
  Globe,
  Info,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  X,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { NotificationsPopover } from "@/components/layout/notifications-popover";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { useResolveStore } from "@/hooks/use-resolve-store";
import { LANGUAGE_LABELS } from "@/lib/i18n";
import type { SupportedLanguage } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
}

interface AppShellProps {
  children: React.ReactNode;
  navItems: NavItem[];
  workspaceLabel: string;
  switchHref: string;
  switchLabel: string;
}

export function AppShell({
  children,
  navItems,
  workspaceLabel,
  switchHref,
  switchLabel,
}: AppShellProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const {
    currentUser,
    setCommandOpen,
    companies,
    activeCompany,
    switchCompany,
    uiLanguage,
    setUiLanguage,
    t,
  } = useResolveStore();

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden md:flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-200 shrink-0",
          collapsed ? "w-[64px]" : "w-[236px]"
        )}
      >
        <div
          className={cn(
            "flex h-14 items-center border-b border-sidebar-border px-3",
            collapsed ? "justify-center" : "justify-between"
          )}
        >
          <Logo href="/" collapsed={collapsed} />
          {!collapsed && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setCollapsed(true)}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
            >
              <PanelLeftClose className="h-4 w-4 text-muted-foreground" />
            </Button>
          )}
        </div>

        {collapsed && (
          <div className="flex justify-center py-2 border-b border-sidebar-border">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setCollapsed(false)}
              aria-label="Expand sidebar"
              title="Expand sidebar"
            >
              <PanelLeftOpen className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        )}

        <div className="px-3 pt-3 pb-1">
          {!collapsed && (
            <p className="px-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {workspaceLabel}
            </p>
          )}
        </div>

        <nav className="flex-1 space-y-1 px-2 py-2" aria-label="Sidebar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin" || item.href === "/portal"
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground",
                  collapsed && "justify-center px-2"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge !== undefined && (
                      <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-sidebar-border p-2 space-y-1">
          <Link
            href={switchHref}
            title={collapsed ? switchLabel : undefined}
            className={cn(
              "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors",
              collapsed && "justify-center px-2"
            )}
          >
            <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" />
            {!collapsed && <span>{switchLabel}</span>}
          </Link>

          <Link
            href="/login"
            title={collapsed ? t.nav.signOut : undefined}
            className={cn(
              "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors",
              collapsed && "justify-center px-2"
            )}
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" />
            {!collapsed && <span>{t.nav.signOut}</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-64 flex-col border-r border-border bg-sidebar text-sidebar-foreground">
            <div className="flex h-14 items-center justify-between border-b border-border px-4">
              <Logo href="/" />
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <nav className="flex-1 space-y-1 p-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/admin" || item.href === "/portal"
                    ? pathname === item.href
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="flex-1">{item.label}</span>
                    {item.badge !== undefined && (
                      <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-border p-3 space-y-1">
              <Link
                href={switchHref}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
                <span>{switchLabel}</span>
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{t.nav.signOut}</span>
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Persistent Demo Workspace Label */}
        <div className="flex items-center justify-center gap-2 border-b border-amber-500/25 bg-amber-500/10 px-4 py-1.5 text-[11px] font-medium text-amber-800 dark:text-amber-300">
          <Info className="h-3.5 w-3.5 shrink-0" />
          <span>{t.demoBanner}</span>
        </div>

        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 sm:gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon-sm"
              className="md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu className="h-4 w-4" />
            </Button>

            {/* Company / Tenant Switcher */}
            <div className="flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-muted-foreground hidden sm:block" />
              <Select
                aria-label="Active company workspace"
                value={activeCompany.id}
                onChange={(e) => switchCompany(e.target.value)}
                className="h-8 w-32 sm:w-40 text-xs"
              >
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </div>

            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="hidden sm:flex h-8 w-44 lg:w-60 items-center justify-between rounded-md border border-border bg-muted/40 px-2.5 text-xs text-muted-foreground transition-colors hover:bg-muted/80 cursor-pointer"
            >
              <span className="flex items-center gap-2 truncate">
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Search or jump...</span>
              </span>
              <kbd className="inline-flex items-center rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Interface Language Selector (text labels, no country flags) */}
            <div className="flex items-center gap-1">
              <Globe className="h-3.5 w-3.5 text-muted-foreground hidden sm:block" />
              <Select
                aria-label="Interface language"
                value={uiLanguage}
                onChange={(e) =>
                  setUiLanguage(e.target.value as SupportedLanguage)
                }
                className="h-8 w-24 text-xs"
              >
                {activeCompany.supportedLanguages.map((lang) => (
                  <option key={lang} value={lang}>
                    {LANGUAGE_LABELS[lang]}
                  </option>
                ))}
              </Select>
            </div>

            <NotificationsPopover />
            <ThemeToggle />
            <div className="hidden sm:flex items-center gap-2 border-l border-border pl-2.5 ml-1">
              <Avatar name={currentUser.name} size="sm" />
              <div className="hidden lg:block leading-tight">
                <p className="text-xs font-medium text-foreground">
                  {currentUser.name}
                </p>
                <p className="text-[11px] text-muted-foreground capitalize">
                  {currentUser.role} · {activeCompany.name}
                </p>
              </div>
            </div>
          </div>
        </header>

        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="flex-1 min-w-0"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}
