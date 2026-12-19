"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Building2, Mail, Search } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useResolveStore } from "@/hooks/use-resolve-store";

export default function CustomersPage() {
  const router = useRouter();
  const { tickets, setSelectedTicketId } = useResolveStore();
  const [query, setQuery] = React.useState("");

  const customers = React.useMemo(() => {
    const map = new Map<
      string,
      {
        id: string;
        name: string;
        email: string;
        company: string;
        plan: string;
        ticketCount: number;
        openCount: number;
        latestTicketId: string;
      }
    >();

    for (const t of tickets) {
      const existing = map.get(t.customerId);
      if (existing) {
        existing.ticketCount += 1;
        if (t.status !== "resolved") existing.openCount += 1;
      } else {
        map.set(t.customerId, {
          id: t.customerId,
          name: t.customerName,
          email: t.customerEmail,
          company: t.customerCompany,
          plan: t.customerPlan,
          ticketCount: 1,
          openCount: t.status !== "resolved" ? 1 : 0,
          latestTicketId: t.id,
        });
      }
    }

    const q = query.trim().toLowerCase();
    return Array.from(map.values()).filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q)
    );
  }, [tickets, query]);

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            Customers
          </h1>
          <p className="text-sm text-muted-foreground">
            Active organizations and contacts across your support queue.
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter customers..."
            className="h-9 pl-8 text-xs"
          />
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Directory ({customers.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-y border-border bg-muted/40 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-2.5">Customer</th>
                  <th className="px-4 py-2.5">Organization</th>
                  <th className="px-4 py-2.5">Plan</th>
                  <th className="px-4 py-2.5">Active Tickets</th>
                  <th className="px-5 py-2.5 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {customers.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => {
                      setSelectedTicketId(c.latestTicketId);
                      router.push("/admin/inbox");
                    }}
                    className="hover:bg-accent/50 transition-colors cursor-pointer"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={c.name} size="sm" />
                        <div>
                          <p className="text-xs font-semibold text-foreground">
                            {c.name}
                          </p>
                          <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {c.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
                        {c.company}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary">{c.plan}</Badge>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {c.openCount > 0 ? (
                        <Badge variant="warning">{c.openCount} active</Badge>
                      ) : (
                        <Badge variant="success">All resolved</Badge>
                      )}
                    </td>
                    <td className="px-5 py-3 text-right font-mono text-xs text-muted-foreground">
                      {c.ticketCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
