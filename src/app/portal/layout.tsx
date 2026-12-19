"use client";

import * as React from "react";
import { LifeBuoy, PlusCircle, Settings } from "lucide-react";
import { AppShell, type NavItem } from "@/components/layout/app-shell";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems: NavItem[] = [
    { label: "My Tickets", href: "/portal", icon: LifeBuoy },
    { label: "Submit Complaint", href: "/portal/new", icon: PlusCircle },
    { label: "Profile Settings", href: "/portal/settings", icon: Settings },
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
