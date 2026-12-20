"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  FolderOpen,
  Hourglass,
  Inbox,
  ShieldCheck,
  Ticket as TicketIcon,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PriorityBadge, StatusBadge } from "@/components/shared/ticket-badges";
import { RelativeTime } from "@/components/shared/relative-time";
import { LOCALE_META } from "@/lib/i18n/config";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

export default function AdminDashboardPage() {
  const router = useRouter();
  const {
    tickets,
    activeCompany,
    auditEvents,
    setSelectedTicketId,
    t,
  } = useOrvexaStore();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const total = tickets.length;
  const intake = tickets.filter(
    (tk) => tk.status === "submitted" || tk.status === "received"
  ).length;
  const inProgress = tickets.filter(
    (tk) => tk.status === "assigned" || tk.status === "waiting_for_customer"
  ).length;
  const resolved = tickets.filter((tk) => tk.status === "resolved").length;

  const timed = tickets.filter(
    (tk) => typeof tk.resolutionTimeMinutes === "number"
  );
  const avgMins =
    timed.length > 0
      ? Math.round(
          timed.reduce((acc, tk) => acc + (tk.resolutionTimeMinutes ?? 0), 0) /
            timed.length
        )
      : 0;

  const priorityData = [
    { name: t.priorities.urgent, count: tickets.filter((x) => x.priority === "urgent").length, color: "#ef4444" },
    { name: t.priorities.high, count: tickets.filter((x) => x.priority === "high").length, color: "#f59e0b" },
    { name: t.priorities.medium, count: tickets.filter((x) => x.priority === "medium").length, color: "#6366f1" },
    { name: t.priorities.low, count: tickets.filter((x) => x.priority === "low").length, color: "#71717a" },
  ];

  return (
    <div className="mx-auto max-w-7xl p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
            {activeCompany.name} — {t.dashboard.title}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {t.dashboard.subtitle}
          </p>
        </div>
        <Link href="/admin/inbox">
          <Button size="sm" className="gap-1.5">
            <Inbox className="h-4 w-4" />
            {t.nav.inbox}
          </Button>
        </Link>
      </div>

      {total === 0 ? (
        <Card>
          <CardContent className="p-10 text-center space-y-3">
            <Inbox className="mx-auto h-8 w-8 text-muted-foreground/50" />
            <p className="text-base font-semibold">{t.dashboard.emptyTitle}</p>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              {t.dashboard.emptyDesc}
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { label: t.dashboard.totalTickets, val: total, icon: TicketIcon },
              { label: t.dashboard.openIntake, val: intake, icon: FolderOpen },
              { label: t.dashboard.inProgress, val: inProgress, icon: Hourglass },
              { label: t.dashboard.resolvedTickets, val: resolved, icon: CheckCircle2 },
              { label: t.dashboard.avgResolution, val: `${avgMins}m`, icon: Clock },
            ].map((k) => {
              const Icon = k.icon;
              return (
                <Card key={k.label}>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{k.label}</span>
                      <Icon className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="mt-3 text-2xl font-semibold tabular-nums">{k.val}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Recent Tickets */}
            <Card className="lg:col-span-8">
              <CardHeader className="pb-3">
                <CardTitle>{t.dashboard.recentTickets}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-y border-border bg-muted/40 text-[11px] uppercase text-muted-foreground">
                      <tr>
                        <th className="px-5 py-2.5">#</th>
                        <th className="px-4 py-2.5">{t.common.language}</th>
                        <th className="px-4 py-2.5">Status</th>
                        <th className="px-5 py-2.5">Priority</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {tickets.slice(0, 6).map((tk) => (
                        <tr
                          key={tk.id}
                          onClick={() => {
                            setSelectedTicketId(tk.id);
                            router.push("/admin/inbox");
                          }}
                          className="hover:bg-accent/50 cursor-pointer"
                        >
                          <td className="px-5 py-3">
                            <span className="font-mono text-xs text-muted-foreground mr-2">
                              {tk.number}
                            </span>
                            <span className="text-xs font-medium text-foreground">
                              {tk.subject}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-xs whitespace-nowrap">
                            {LOCALE_META[tk.detectedLanguage].nativeName}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <StatusBadge status={tk.status} />
                          </td>
                          <td className="px-5 py-3 whitespace-nowrap">
                            <PriorityBadge priority={tk.priority} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Priority Chart */}
            <Card className="lg:col-span-4">
              <CardHeader className="pb-2">
                <CardTitle>{t.dashboard.priorityTitle}</CardTitle>
              </CardHeader>
              <CardContent className="h-[240px]">
                {mounted && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={priorityData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} className="text-border opacity-60" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                      <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={40}>
                        {priorityData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Audit Log */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>{t.dashboard.auditLog}</CardTitle>
              <CardDescription>{activeCompany.name}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {auditEvents.slice(0, 5).map((ev) => (
                <div key={ev.id} className="flex items-center justify-between gap-3 text-xs border-b border-border/60 pb-2.5 last:border-0 last:pb-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                    <p className="truncate">
                      <span className="font-medium">{ev.actor}</span>{" "}
                      <span className="text-muted-foreground">{ev.action}</span>{" "}
                      <span className="font-mono">{ev.target}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant={ev.outcome === "Pending Approval" ? "warning" : "secondary"} className="text-[10px]">
                      {ev.outcome}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      <RelativeTime date={ev.createdAt} />
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
