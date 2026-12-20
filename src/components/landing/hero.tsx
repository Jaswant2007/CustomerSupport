"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Copy,
  Inbox,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const PREVIEW_TABS = [
  {
    id: "RES-1042",
    customer: "Northwind Logistics",
    language: "English",
    subject: "Possible duplicate invoice charge on annual renewal",
    priority: "Urgent",
    reviewFlag: "Refund requests require team member verification",
    draft:
      "Hi Marcus, I can help prepare this request. A team member must verify both transaction references (#TXN-99281 and #TXN-99282) in our billing ledger and approve any refund.",
  },
  {
    id: "RES-1041",
    customer: "Solaris Tech",
    language: "Spanish (translated to English)",
    subject: "Error 502 al recibir webhooks en nuestra cuenta",
    priority: "High",
    reviewFlag: "Reply prepared in Spanish — review before sending",
    draft:
      "Hola Lucia, gracias por avisarnos sobre los errores 502 en RES-1041. Un miembro de nuestro equipo técnico está revisando los registros de entrega de webhooks.",
  },
];

export function Hero() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const current = PREVIEW_TABS[activeIdx];

  return (
    <section className="relative overflow-hidden border-b border-border/60 pt-14 pb-20 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="text-3xl sm:text-5xl font-semibold tracking-tight text-foreground leading-[1.12]"
          >
            Customer support that keeps every conversation moving.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed"
          >
            Manage customer requests, bring your team into one shared inbox and
            use AI-assisted suggestions to prepare clearer replies across
            languages.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Link href="/admin" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto gap-2">
                Explore the workspace
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="#how-it-works" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                See how it works
              </Button>
            </a>
          </motion.div>

          <p className="mt-4 text-xs text-muted-foreground">
            AI suggestions are reviewed by your team before they are sent. ·{" "}
            <Link href="/portal" className="text-primary hover:underline">
              Open Customer Portal
            </Link>
          </p>
        </div>

        {/* Product Workspace Preview with clear Demo Data label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-12 rounded-xl border border-border bg-card shadow-md overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="ml-2 text-[11px] font-mono text-muted-foreground">
                Support Inbox · Acme Cloud
              </span>
            </div>
            <Badge variant="warning" className="text-[10px]">
              Demo workspace – sample data
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
            {/* Left Sample Queue */}
            <div className="lg:col-span-4 p-4 space-y-2.5 bg-sidebar/50">
              <div className="flex items-center justify-between pb-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                  <Inbox className="h-3.5 w-3.5 text-primary" />
                  Support inbox
                </span>
                <span className="text-[11px] text-muted-foreground">
                  Sample tickets
                </span>
              </div>

              {PREVIEW_TABS.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full rounded-lg border p-3 text-left transition-all cursor-pointer ${
                    activeIdx === idx
                      ? "border-primary/40 bg-primary/[0.05]"
                      : "border-border bg-background hover:bg-accent/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {tab.id} · {tab.customer}
                    </span>
                    <Badge
                      variant={tab.priority === "Urgent" ? "danger" : "warning"}
                      className="text-[10px]"
                    >
                      {tab.priority}
                    </Badge>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-foreground line-clamp-1">
                    {tab.subject}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Language: {tab.language}
                  </p>
                </button>
              ))}
            </div>

            {/* Right Reply Suggestion Preview */}
            <div className="lg:col-span-8 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {current.id} · {current.customer}
                  </span>
                  <h3 className="text-sm font-semibold text-foreground mt-0.5">
                    {current.subject}
                  </h3>
                </div>
                <Badge variant="outline" className="text-[11px]">
                  {current.language}
                </Badge>
              </div>

              <div className="rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-300 flex items-center gap-2">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                <span>{current.reviewFlag}</span>
              </div>

              <div className="rounded-lg border border-border bg-muted/20 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-primary flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    Suggested reply – review before sending
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  {current.draft}
                </p>
                <div className="flex items-center justify-end pt-1">
                  <Link href="/admin/inbox">
                    <Button size="sm" variant="secondary" className="h-7 text-xs gap-1.5">
                      <Copy className="h-3 w-3" />
                      Review in Support Inbox
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
