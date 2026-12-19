"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  Inbox,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const PREVIEW_TABS = [
  {
    id: "RES-1042",
    customer: "Acme Cloud",
    subject: "Duplicate invoice charge on Enterprise renewal",
    sentiment: "Frustrated",
    priority: "Urgent",
    draft:
      "Hi Marcus, I've verified the duplicate charge #TXN-99282 and initiated an immediate $2,400 refund...",
  },
  {
    id: "RES-1041",
    customer: "VanguardPay",
    subject: "Webhook delivery failing with 502 on EU-West",
    sentiment: "Urgent",
    priority: "High",
    draft:
      "Hi Sophia, we stabilized the EU-West relay node and replayed your 14 queued webhook events...",
  },
];

export function Hero() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const current = PREVIEW_TABS[activeIdx];

  return (
    <section className="relative overflow-hidden border-b border-border/60 pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Subtle radial background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(79,70,229,0.10),transparent)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(99,102,241,0.16),transparent)]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground mb-6"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>Introducing ResolveAI Resolution Copilot</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="text-3xl sm:text-5xl font-semibold tracking-tight text-foreground leading-[1.12]"
          >
            Customer support, reimagined with intelligence.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed"
          >
            Triage incoming complaints, detect customer sentiment in real time,
            and ship accurate, human-grade resolutions in seconds with an
            AI-native inbox built for modern SaaS teams.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Link href="/register" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto gap-2">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/admin" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore Dashboard
              </Button>
            </Link>
          </motion.div>

          <p className="mt-4 text-xs text-muted-foreground">
            Interactive Week 1 prototype · No credit card required ·{" "}
            <Link href="/portal" className="text-primary hover:underline">
              Try Customer Portal
            </Link>
          </p>
        </div>

        {/* Animated Interactive Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="mt-14 rounded-xl border border-border bg-card shadow-[0_18px_50px_-15px_rgba(0,0,0,0.12)] dark:shadow-[0_18px_50px_-15px_rgba(0,0,0,0.55)] overflow-hidden"
        >
          {/* Window Chrome */}
          <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
            </div>
            <div className="text-[11px] font-mono text-muted-foreground">
              app.resolveai.io/admin/inbox
            </div>
            <Badge variant="default" className="text-[10px]">
              Live Preview
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
            {/* Left Mini Inbox */}
            <div className="lg:col-span-4 p-4 space-y-2.5 bg-sidebar/50">
              <div className="flex items-center justify-between pb-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                  <Inbox className="h-3.5 w-3.5 text-primary" />
                  Smart Inbox
                </span>
                <span className="text-[11px] text-muted-foreground">
                  Click to switch
                </span>
              </div>

              {PREVIEW_TABS.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full rounded-lg border p-3 text-left transition-all cursor-pointer ${
                    activeIdx === idx
                      ? "border-primary/40 bg-primary/[0.05] shadow-2xs"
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
                </button>
              ))}

              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="rounded-md border border-border bg-background p-2.5">
                  <p className="text-[10px] text-muted-foreground">Avg. First Reply</p>
                  <p className="mt-0.5 text-sm font-semibold flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-emerald-500" />
                    14m
                  </p>
                </div>
                <div className="rounded-md border border-border bg-background p-2.5">
                  <p className="text-[10px] text-muted-foreground">CSAT Score</p>
                  <p className="mt-0.5 text-sm font-semibold flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                    98.4%
                  </p>
                </div>
              </div>
            </div>

            {/* Right Mini AI Copilot */}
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
                <div className="flex items-center gap-2">
                  <Badge variant="warning">Sentiment: {current.sentiment}</Badge>
                  <Badge variant="default" className="gap-1">
                    <Sparkles className="h-3 w-3" />
                    Copilot Ready
                  </Badge>
                </div>
              </div>

              <div className="rounded-lg border border-primary/25 bg-primary/[0.03] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-primary flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    Suggested Resolution Draft
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    97% confidence
                  </span>
                </div>
                <motion.p
                  key={current.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="text-xs sm:text-sm text-foreground/90 leading-relaxed"
                >
                  {current.draft}
                </motion.p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-muted-foreground">
                    Recommended: Verify ledger & send confirmation
                  </span>
                  <Link href="/admin/inbox">
                    <Button size="sm" variant="secondary" className="h-7 text-xs gap-1.5">
                      <Copy className="h-3 w-3" />
                      Open in Inbox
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
