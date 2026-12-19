"use client";

import { useRouter } from "next/navigation";
import { Sparkles, UserCheck } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RelativeTime } from "@/components/shared/relative-time";
import { useResolveStore } from "@/hooks/use-resolve-store";

export function RecentActivityPanel() {
  const router = useRouter();
  const { activities, setSelectedTicketId } = useResolveStore();

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Live workspace & Copilot audit trail</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.slice(0, 6).map((act) => {
          const isAI = act.actor.toLowerCase().includes("copilot");
          return (
            <div key={act.id} className="flex items-start gap-3">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-muted/50">
                {isAI ? (
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                ) : (
                  <UserCheck className="h-3.5 w-3.5 text-muted-foreground" />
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
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  <RelativeTime date={act.createdAt} />
                </p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
