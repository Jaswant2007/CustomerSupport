"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  FolderOpen,
  PlusCircle,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { PriorityBadge, StatusBadge } from "@/components/shared/ticket-badges";
import { RelativeTime } from "@/components/shared/relative-time";
import { useResolveStore } from "@/hooks/use-resolve-store";

export default function CustomerPortalPage() {
  const router = useRouter();
  const { tickets, activeCompany, t } = useResolveStore();
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");

  const myTickets = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets
      .filter(
        (tk) =>
          tk.customerId === "cust-1" ||
          tk.customerEmail === "marcus@client-org.example"
      )
      .filter((tk) => {
        if (statusFilter !== "all" && tk.status !== statusFilter) return false;
        if (q) {
          return `${tk.number} ${tk.subject} ${tk.category}`
            .toLowerCase()
            .includes(q);
        }
        return true;
      });
  }, [tickets, search, statusFilter]);

  const intakeCount = myTickets.filter(
    (tk) => tk.status === "submitted" || tk.status === "received"
  ).length;
  const inReviewCount = myTickets.filter(
    (tk) => tk.status === "assigned" || tk.status === "waiting_for_customer"
  ).length;
  const resolvedCount = myTickets.filter(
    (tk) => tk.status === "resolved"
  ).length;

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            {t.portal.title} — {activeCompany.name}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {t.portal.subtitle}
          </p>
        </div>
        <Link href="/portal/new">
          <Button size="sm" className="gap-1.5">
            <PlusCircle className="h-4 w-4" />
            {t.portal.newTicketBtn}
          </Button>
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">
                {t.portal.openRequests}
              </p>
              <p className="mt-1 text-2xl font-semibold">{intakeCount}</p>
            </div>
            <FolderOpen className="h-5 w-5 text-sky-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">
                {t.portal.inReview}
              </p>
              <p className="mt-1 text-2xl font-semibold">{inReviewCount}</p>
            </div>
            <Clock className="h-5 w-5 text-amber-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">
                {t.portal.resolved}
              </p>
              <p className="mt-1 text-2xl font-semibold">{resolvedCount}</p>
            </div>
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </CardContent>
        </Card>
      </div>

      {/* My Tickets List */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
          <CardTitle>
            {t.nav.myTickets} ({myTickets.length})
          </CardTitle>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.portal.searchPlaceholder}
                className="h-8 pl-8 text-xs"
              />
            </div>
            <Select
              aria-label="Filter my tickets by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-8 w-36 text-xs"
            >
              <option value="all">{t.portal.allStatus}</option>
              <option value="submitted">{t.statuses.submitted}</option>
              <option value="received">{t.statuses.received}</option>
              <option value="assigned">{t.statuses.assigned}</option>
              <option value="waiting_for_customer">
                {t.statuses.waiting_for_customer}
              </option>
              <option value="resolved">{t.statuses.resolved}</option>
            </Select>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {myTickets.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-sm font-medium text-foreground">
                {t.portal.emptyTitle}
              </p>
              <p className="text-xs text-muted-foreground">
                {t.portal.emptyBody}
              </p>
              <Link href="/portal/new">
                <Button size="sm" variant="outline">
                  {t.portal.newTicketBtn}
                </Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {myTickets.map((ticket) => (
                <button
                  key={ticket.id}
                  type="button"
                  onClick={() => router.push(`/portal/tickets/${ticket.id}`)}
                  className="flex w-full flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 text-left hover:bg-accent/50 transition-colors cursor-pointer"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground">
                        {ticket.number}
                      </span>
                      <span className="text-xs text-muted-foreground">·</span>
                      <span className="text-xs text-muted-foreground">
                        {ticket.category}
                      </span>
                      <span className="text-xs text-muted-foreground">·</span>
                      <span className="text-xs text-muted-foreground">
                        Owner: {ticket.assigneeName}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-foreground truncate">
                      {ticket.subject}
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {ticket.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <StatusBadge status={ticket.status} />
                    <PriorityBadge priority={ticket.priority} />
                    <span className="text-xs text-muted-foreground ml-2">
                      <RelativeTime date={ticket.updatedAt} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
