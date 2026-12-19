"use client";

import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  FolderOpen,
  Hourglass,
  Inbox,
  Sparkles,
  Ticket as TicketIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { KpiCard } from "@/components/admin/kpi-card";
import { TicketTrendsChart } from "@/components/admin/ticket-trends-chart";
import { PriorityChart } from "@/components/admin/priority-chart";
import { RecentTicketsTable } from "@/components/admin/recent-tickets-table";
import { RecentActivityPanel } from "@/components/admin/recent-activity-panel";
import { useResolveStore } from "@/hooks/use-resolve-store";

export default function AdminDashboardPage() {
  const { tickets, currentUser } = useResolveStore();

  const total = tickets.length;
  const open = tickets.filter((t) => t.status === "open").length;
  const pending = tickets.filter((t) => t.status === "pending").length;
  const resolved = tickets.filter((t) => t.status === "resolved").length;

  const avgResponseMins = Math.round(
    tickets.reduce((acc, t) => acc + (t.responseTimeMinutes ?? 24), 0) /
      Math.max(tickets.length, 1)
  );

  return (
    <div className="mx-auto max-w-7xl p-4 sm:p-6 space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            Welcome back, {currentUser.name.split(" ")[0]}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Here is your support queue health and AI Copilot performance today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin/inbox">
            <Button size="sm" className="gap-1.5">
              <Inbox className="h-4 w-4" />
              Open Smart Inbox
            </Button>
          </Link>
          <Link href="/portal/new">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Sparkles className="h-4 w-4 text-primary" />
              Simulate New Ticket
            </Button>
          </Link>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KpiCard
          title="Total Tickets"
          value={total}
          delta="+12% vs last wk"
          deltaPositive
          icon={TicketIcon}
          delay={0}
        />
        <KpiCard
          title="Open Tickets"
          value={open}
          delta={`${open} need triage`}
          deltaPositive={false}
          icon={FolderOpen}
          delay={0.05}
        />
        <KpiCard
          title="Pending Tickets"
          value={pending}
          delta="Awaiting reply"
          deltaPositive
          icon={Hourglass}
          delay={0.1}
        />
        <KpiCard
          title="Resolved Tickets"
          value={resolved}
          delta="98.4% CSAT"
          deltaPositive
          icon={CheckCircle2}
          delay={0.15}
        />
        <KpiCard
          title="Avg. Resolution"
          value={avgResponseMins}
          suffix="m"
          delta="-4m faster"
          deltaPositive
          icon={Clock}
          delay={0.2}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <TicketTrendsChart />
        </div>
        <div className="lg:col-span-4">
          <PriorityChart />
        </div>
      </div>

      {/* Recent Tickets + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <RecentTicketsTable />
        </div>
        <div className="lg:col-span-4">
          <RecentActivityPanel />
        </div>
      </div>
    </div>
  );
}
