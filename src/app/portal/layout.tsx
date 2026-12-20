"use client";

import * as React from "react";
import { LifeBuoy, PlusCircle, Settings } from "lucide-react";
import { AppShell, type NavItem } from "@/components/layout/app-shell";
import { useResolveStore } from "@/hooks/use-resolve-store";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t } = useResolveStore();

  const navItems: NavItem[] = [
    { label: t.nav.myTickets, href: "/portal", icon: LifeBuoy },
    { label: t.nav.submitComplaint, href: "/portal/new", icon: PlusCircle },
    { label: t.nav.profileSettings, href: "/portal/settings", icon: Settings },
  ];

  return (
    <React.Suspense fallback={<div className="min-h-screen bg-background" />}>
      <AppShell
        navItems={navItems}
        workspaceLabel="Customer Portal"
        switchHref="/admin"
        switchLabel="Admin Workspace"
      >
        {children}
      </AppShell>
    </React.Suspense>
  );
}
