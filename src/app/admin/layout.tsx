"use client";

import * as React from "react";
import { Inbox, LayoutDashboard, Settings, Users } from "lucide-react";
import { AppShell, type NavItem } from "@/components/layout/app-shell";
import { useResolveStore } from "@/hooks/use-resolve-store";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { tickets, t } = useResolveStore();
  const activeCount = tickets.filter(
    (tk) => tk.status === "submitted" || tk.status === "received"
  ).length;

  const navItems: NavItem[] = [
    { label: t.nav.dashboard, href: "/admin", icon: LayoutDashboard },
    {
      label: t.nav.inbox,
      href: "/admin/inbox",
      icon: Inbox,
      badge: activeCount > 0 ? activeCount : undefined,
    },
    { label: t.nav.customers, href: "/admin/customers", icon: Users },
    { label: t.nav.settings, href: "/admin/settings", icon: Settings },
  ];

  return (
    <React.Suspense fallback={<div className="min-h-screen bg-background" />}>
      <AppShell
        navItems={navItems}
        workspaceLabel="Admin Workspace"
        switchHref="/portal"
        switchLabel="Customer Portal"
      >
        {children}
      </AppShell>
    </React.Suspense>
  );
}
