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
  const { tickets } = useResolveStore();
  const openCount = tickets.filter((t) => t.status === "open").length;

  const navItems: NavItem[] = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    {
      label: "Smart Inbox",
      href: "/admin/inbox",
      icon: Inbox,
      badge: openCount > 0 ? openCount : undefined,
    },
    { label: "Customers", href: "/admin/customers", icon: Users },
    { label: "Settings", href: "/admin/settings", icon: Settings },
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
