"use client";

import * as React from "react";
import {
  BarChart3,
  BookOpen,
  Inbox,
  LayoutDashboard,
  Settings,
} from "lucide-react";
import { AppShell, type NavItem } from "@/components/layout/app-shell";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { tickets, t } = useOrvexaStore();
  const intakeCount = tickets.filter(
    (tk) => tk.status === "submitted" || tk.status === "received"
  ).length;

  const navItems: NavItem[] = [
    { label: t.nav.dashboard, href: "/admin", icon: LayoutDashboard },
    {
      label: t.nav.inbox,
      href: "/admin/inbox",
      icon: Inbox,
      badge: intakeCount > 0 ? intakeCount : undefined,
    },
    { label: t.nav.knowledge, href: "/admin/knowledge", icon: BookOpen },
    { label: t.nav.languageAnalytics, href: "/admin/analytics", icon: BarChart3 },
    { label: t.nav.settings, href: "/admin/settings", icon: Settings },
  ];

  return (
    <React.Suspense fallback={<div className="min-h-screen bg-background" />}>
      <AppShell
        navItems={navItems}
        workspaceLabel={t.nav.adminWorkspace}
        switchHref="/portal"
        switchLabel={t.nav.customerPortal}
      >
        {children}
      </AppShell>
    </React.Suspense>
  );
}
