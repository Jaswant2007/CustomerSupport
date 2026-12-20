"use client";

import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  FolderOpen,
  Hourglass,
  Inbox,
  Ticket as TicketIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { KpiCard } from "@/components/admin/kpi-card";
import { TicketTrendsChart } from "@/components/admin/ticket-trends-chart";
import { PriorityChart } from "@/components/admin/priority-chart";
import { RecentTicketsTable } from "@/components/admin/recent-tickets-table";
import { RecentActivityPanel } from "@/components/admin/recent-activity-panel";
import { useResolveStore } from "@/hooks/use-resolve-store";

export default function AdminDashboardPage() {
  const { tickets, currentUser, activeCompany } = useResolveStore();

  const total = tickets.length;
  const intakeCount = tickets.filter(
    (t) => t.status === "submitted" || t.status === "received"
  ).length;
  const activeCount = tickets.filter(
    (t) => t.status === "assigned" || t.status === "waiting_for_customer"
  ).length;
  const resolvedCount = tickets.filter((t) => t.status === "resolved").length;

  const ticketsWithTime = tickets.filter(
    (t) => typeof t.responseTimeMinutes === "number"
  );
  const avgResponseMins =
    ticketsWithTime.length > 0
      ? Math.round(
          ticketsWithTime.reduce(
            (acc, t) => acc + (t.responseTimeMinutes ?? 0),
            0
          ) / ticketsWithTime.length
        )
      : 0;

  return (
    <div className="mx-auto max-w-7xl p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            {activeCompany.name} — Workspace Overview
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Signed in as {currentUser.name}. All counts are computed directly
            from {activeCompany.name}&apos;s active tickets.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin/inbox">
            <Button size="sm" className="gap-1.5">
              <Inbox className="h-4 w-4" />
              Open Support Inbox
            </Button>
          </Link>
        </div>
      </div>

      {/* Empty State when a newly created company has 0 tickets */}
      {total === 0 ? (
        <Card>
          <CardContent className="p-10 text-center space-y-3">
            <Inbox className="mx-auto h-8 w-8 text-muted-foreground/50" />
            <p className="text-base font-semibold text-foreground">
              No ticket data yet
            </p>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              {activeCompany.name} has 0 tickets. Submit a ticket from the
              Customer Portal to populate queue metrics and charts.
            </p>
            <Link href="/portal/new">
              <Button size="sm" variant="outline">
                Submit First Ticket
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* 5 KPI Cards — Single Source of Truth */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <KpiCard
              title="Total Tickets"
              value={total}
              delta={`${activeCompany.name} queue`}
              deltaPositive
              icon={TicketIcon}
              delay={0}
            />
            <KpiCard
              title="Submitted / Received"
              value={intakeCount}
              delta="Awaiting assignment"
              deltaPositive={intakeCount === 0}
              icon={FolderOpen}
              delay={0.05}
            />
            <KpiCard
              title="Assigned / Waiting"
              value={activeCount}
              delta="In progress"
              deltaPositive
              icon={Hourglass}
              delay={0.1}
            />
            <KpiCard
              title="Resolved Tickets"
              value={resolvedCount}
              delta="Closed in queue"
              deltaPositive
              icon={CheckCircle2}
              delay={0.15}
            />
            <KpiCard
              title="Avg. First Response"
              value={avgResponseMins}
              suffix="m"
              delta={
                ticketsWithTime.length > 0
                  ? `From ${ticketsWithTime.length} tickets`
                  : "No response data yet"
              }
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

          {/* Recent Tickets + Audit Log */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <RecentTicketsTable />
            </div>
            <div className="lg:col-span-4">
              <RecentActivityPanel />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
