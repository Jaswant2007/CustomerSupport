"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  ArrowLeftRight,
  Building2,
  LogIn,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  X,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LanguageSelector } from "@/components/layout/language-selector";
import { NotificationsPopover } from "@/components/layout/notifications-popover";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";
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
    logoutUser,
    setCommandOpen,
    companies,
    activeCompany,
    switchCompany,
    t,
  } = useOrvexaStore();

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden md:flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-150 shrink-0",
          collapsed ? "w-[64px]" : "w-[244px]"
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
                  "flex min-h-[44px] items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors duration-150",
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
            className={cn(
              "flex min-h-[44px] items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors duration-150",
              collapsed && "justify-center px-2"
            )}
          >
            <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" />
            {!collapsed && <span>{switchLabel}</span>}
          </Link>

          {currentUser ? (
            <button
              type="button"
              onClick={logoutUser}
              className={cn(
                "flex w-full min-h-[44px] items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors duration-150 cursor-pointer",
                collapsed && "justify-center px-2"
              )}
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" />
              {!collapsed && <span>{t.nav.signIn}</span>}
            </button>
          ) : (
            <Link
              href="/login"
              className={cn(
                "flex min-h-[44px] items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors duration-150",
                collapsed && "justify-center px-2"
              )}
            >
              <LogIn className="h-3.5 w-3.5 shrink-0" />
              {!collapsed && <span>{t.nav.signIn}</span>}
            </Link>
          )}
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-64 flex-col border-r border-border bg-sidebar text-sidebar-foreground">
            <div className="flex h-14 items-center justify-between border-b border-border px-4">
              <Logo href="/" />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileOpen(false)}
                aria-label={t.common.close}
                className="min-h-[44px] min-w-[44px]"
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
                      "flex min-h-[44px] items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150",
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="flex-1">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-border p-3 space-y-1">
              <Link
                href={switchHref}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-accent"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
                <span>{switchLabel}</span>
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-accent"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>{t.nav.signIn}</span>
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex min-h-[60px] items-center justify-between gap-2 border-b border-border bg-background/90 px-4 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden min-h-[44px] min-w-[44px]"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
            >
              <Menu className="h-4 w-4" />
            </Button>

            {companies.length > 0 && (
              <div className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-muted-foreground hidden sm:block" />
                <Select
                  aria-label={t.common.company}
                  value={activeCompany.id}
                  onChange={(e) => switchCompany(e.target.value)}
                  className="min-h-[44px] sm:min-h-[36px] w-36 sm:w-44 text-xs"
                >
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
              </div>
            )}

            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="hidden lg:flex min-h-[44px] sm:min-h-[36px] w-52 items-center justify-between rounded-md border border-border bg-muted/40 px-2.5 text-xs text-muted-foreground hover:bg-muted/80 cursor-pointer"
            >
              <span className="flex items-center gap-2 truncate">
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{t.common.searchShortcut}</span>
              </span>
              <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LanguageSelector ariaLabel={t.common.language} />
            <NotificationsPopover />
            <ThemeToggle className="min-h-[44px] min-w-[44px]" />
            {currentUser ? (
              <div className="hidden sm:flex items-center gap-2 border-l border-border pl-2.5 ml-1">
                <Avatar name={currentUser.name} size="sm" />
                <div className="hidden xl:block leading-tight">
                  <p className="text-xs font-medium text-foreground">
                    {currentUser.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {activeCompany.name}
                  </p>
                </div>
              </div>
            ) : (
              <Link href="/login" className="hidden sm:inline-flex">
                <Button variant="outline" className="min-h-[44px] text-xs">
                  {t.nav.signIn}
                </Button>
              </Link>
            )}
          </div>
        </header>

        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="flex-1 min-w-0"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}
