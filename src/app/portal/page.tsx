"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock, FolderOpen, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PriorityBadge, StatusBadge } from "@/components/shared/ticket-badges";
import { RelativeTime } from "@/components/shared/relative-time";
import { SupportChat } from "@/components/portal/support-chat";
import { LOCALE_META } from "@/lib/i18n/config";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

export default function CustomerPortalPage() {
  const router = useRouter();
  const { tickets, activeCompany, currentUser, t } = useOrvexaStore();

  const myTickets = React.useMemo(
    () =>
      currentUser
        ? tickets.filter(
            (tk) =>
              tk.customerId === currentUser.id ||
              tk.customerEmail === currentUser.email
          )
        : [],
    [tickets, currentUser]
  );

  const openCount = myTickets.filter(
    (tk) => tk.status === "submitted" || tk.status === "received"
  ).length;
  const reviewCount = myTickets.filter(
    (tk) => tk.status === "assigned" || tk.status === "waiting_for_customer"
  ).length;
  const resolvedCount = myTickets.filter((tk) => tk.status === "resolved").length;

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
            {t.portal.title} — {activeCompany.name}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">{t.portal.subtitle}</p>
        </div>
        <Link href="/portal/new">
          <Button size="sm" className="gap-1.5">
            <PlusCircle className="h-4 w-4" />
            {t.portal.newTicketBtn}
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{t.portal.openRequests}</p>
              <p className="mt-1 text-2xl font-semibold">{openCount}</p>
            </div>
            <FolderOpen className="h-5 w-5 text-sky-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{t.portal.inReview}</p>
              <p className="mt-1 text-2xl font-semibold">{reviewCount}</p>
            </div>
            <Clock className="h-5 w-5 text-amber-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{t.portal.resolved}</p>
              <p className="mt-1 text-2xl font-semibold">{resolvedCount}</p>
            </div>
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </CardContent>
        </Card>
      </div>

      <SupportChat />

      <Card>
        <CardHeader>
          <CardTitle>
            {t.nav.myTickets} ({myTickets.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {myTickets.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-sm font-medium">{t.portal.emptyTitle}</p>
              <p className="text-xs text-muted-foreground">{t.portal.emptyDesc}</p>
              <Link href="/portal/new">
                <Button size="sm" variant="outline">
                  {t.portal.newTicketBtn}
                </Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {myTickets.map((tk) => (
                <button
                  key={tk.id}
                  type="button"
                  onClick={() => router.push(`/portal/tickets/${tk.id}`)}
                  className="flex w-full flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 text-left hover:bg-accent/50 cursor-pointer"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-mono">{tk.number}</span>
                      <span>·</span>
                      <span>{LOCALE_META[tk.customerLanguage].nativeName}</span>
                    </div>
                    <p className="text-sm font-semibold text-foreground truncate">{tk.subject}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <StatusBadge status={tk.status} />
                    <PriorityBadge priority={tk.priority} />
                    <span className="text-xs text-muted-foreground ml-2">
                      <RelativeTime date={tk.updatedAt} />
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
