"use client";

import * as React from "react";
import { BookOpen, LifeBuoy, PlusCircle, Settings } from "lucide-react";
import { AppShell, type NavItem } from "@/components/layout/app-shell";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t } = useOrvexaStore();

  const navItems: NavItem[] = [
    { label: t.nav.myTickets, href: "/portal", icon: LifeBuoy },
    { label: t.nav.newTicket, href: "/portal/new", icon: PlusCircle },
    { label: t.nav.helpCenter, href: "/portal/help", icon: BookOpen },
    { label: t.nav.profileSettings, href: "/portal/settings", icon: Settings },
  ];

  return (
    <React.Suspense fallback={<div className="min-h-screen bg-background" />}>
      <AppShell
        navItems={navItems}
        workspaceLabel={t.nav.customerPortal}
        switchHref="/admin"
        switchLabel={t.nav.adminWorkspace}
      >
        {children}
      </AppShell>
    </React.Suspense>
  );
}
