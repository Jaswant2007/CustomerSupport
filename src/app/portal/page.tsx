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
  const { tickets } = useResolveStore();
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");

  // Show tickets belonging to demo customer Marcus Vance (cust-1) plus any newly created tickets
  const myTickets = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets
      .filter((t) => t.customerId === "cust-1" || t.customerEmail === "marcus@acmecloud.io")
      .filter((t) => {
        if (statusFilter !== "all" && t.status !== statusFilter) return false;
        if (q) {
          return `${t.number} ${t.subject} ${t.category}`
            .toLowerCase()
            .includes(q);
        }
        return true;
      });
  }, [tickets, search, statusFilter]);

  const openCount = myTickets.filter((t) => t.status === "open").length;
  const pendingCount = myTickets.filter((t) => t.status === "pending").length;
  const resolvedCount = myTickets.filter((t) => t.status === "resolved").length;

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            Customer Support Portal
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Track your active requests, view replies, or submit a new complaint.
          </p>
        </div>
        <Link href="/portal/new">
          <Button size="sm" className="gap-1.5">
            <PlusCircle className="h-4 w-4" />
            Submit New Complaint
          </Button>
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Open Requests</p>
              <p className="mt-1 text-2xl font-semibold">{openCount}</p>
            </div>
            <FolderOpen className="h-5 w-5 text-sky-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">In Progress</p>
              <p className="mt-1 text-2xl font-semibold">{pendingCount}</p>
            </div>
            <Clock className="h-5 w-5 text-amber-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Resolved</p>
              <p className="mt-1 text-2xl font-semibold">{resolvedCount}</p>
            </div>
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </CardContent>
        </Card>
      </div>

      {/* My Tickets List */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
          <CardTitle>My Tickets ({myTickets.length})</CardTitle>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search my tickets..."
                className="h-8 pl-8 text-xs"
              />
            </div>
            <Select
              aria-label="Filter my tickets by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-8 w-32 text-xs"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="pending">Pending</option>
              <option value="resolved">Resolved</option>
            </Select>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {myTickets.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-sm font-medium text-foreground">
                No tickets found
              </p>
              <p className="text-xs text-muted-foreground">
                Submit a new complaint or clear your filters to see your tickets.
              </p>
              <Link href="/portal/new">
                <Button size="sm" variant="outline">
                  Submit a Complaint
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
