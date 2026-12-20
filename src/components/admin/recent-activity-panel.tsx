"use client";

import { useRouter } from "next/navigation";
import { ShieldCheck, Sparkles } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RelativeTime } from "@/components/shared/relative-time";
import { useResolveStore } from "@/hooks/use-resolve-store";

export function RecentActivityPanel() {
  const router = useRouter();
  const { auditEvents, activeCompany, setSelectedTicketId } = useResolveStore();

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle>Audit & Activity Log</CardTitle>
        <CardDescription>
          Scoped to {activeCompany.name} · Actor, action, target & outcome
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {auditEvents.length === 0 ? (
          <p className="py-6 text-center text-xs text-muted-foreground">
            No audit events recorded yet.
          </p>
        ) : (
          auditEvents.slice(0, 6).map((act) => {
            const isAI = act.actor.toLowerCase().includes("engine");
            return (
              <div key={act.id} className="flex items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-muted/50">
                  {isAI ? (
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                  ) : (
                    <ShieldCheck className="h-3.5 w-3.5 text-muted-foreground" />
                  )}
                </div>
                <div className="min-w-0 flex-1 text-xs leading-relaxed">
                  <p className="text-foreground">
                    <span className="font-medium">{act.actor}</span>{" "}
                    <span className="text-muted-foreground">{act.action}</span>{" "}
                    {act.ticketId ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTicketId(act.ticketId!);
                          router.push("/admin/inbox");
                        }}
                        className="font-mono font-medium text-primary hover:underline cursor-pointer"
                      >
                        {act.target}
                      </button>
                    ) : (
                      <span className="font-mono font-medium">{act.target}</span>
                    )}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <Badge
                      variant={
                        act.outcome === "Pending Review" ? "warning" : "secondary"
                      }
                      className="text-[10px] py-0"
                    >
                      {act.outcome}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      <RelativeTime date={act.createdAt} />
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
