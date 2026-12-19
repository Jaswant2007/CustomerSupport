"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PriorityBadge, StatusBadge } from "@/components/shared/ticket-badges";
import { RelativeTime } from "@/components/shared/relative-time";
import { useResolveStore } from "@/hooks/use-resolve-store";

export function RecentTicketsTable() {
  const router = useRouter();
  const { tickets, setSelectedTicketId } = useResolveStore();
  const recent = tickets.slice(0, 6);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div>
          <CardTitle>Recent Tickets</CardTitle>
          <CardDescription>
            Click any ticket to inspect it in Smart Inbox
          </CardDescription>
        </div>
        <Link href="/admin/inbox">
          <Button variant="outline" size="sm" className="gap-1.5 h-8 text-xs">
            Open Inbox
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-y border-border bg-muted/40 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-2.5">Ticket</th>
                <th className="px-4 py-2.5">Customer</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5">Priority</th>
                <th className="px-5 py-2.5 text-right">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recent.map((ticket) => (
                <tr
                  key={ticket.id}
                  onClick={() => {
                    setSelectedTicketId(ticket.id);
                    router.push("/admin/inbox");
                  }}
                  className="hover:bg-accent/50 transition-colors cursor-pointer"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground shrink-0">
                        {ticket.number}
                      </span>
                      <span className="font-medium text-foreground line-clamp-1">
                        {ticket.subject}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-xs font-medium text-foreground">
                      {ticket.customerName}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {ticket.customerCompany}
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <StatusBadge status={ticket.status} />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <PriorityBadge priority={ticket.priority} />
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap text-right text-xs text-muted-foreground">
                    <RelativeTime date={ticket.updatedAt} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
