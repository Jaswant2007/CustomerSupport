import { ArrowRight, Check, MessageSquarePlus, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const STEPS = [
  {
    step: "01",
    title: "Customer submits a complaint",
    description:
      "Through the branded Customer Portal, users log issues with structured categories and priority context.",
  },
  {
    step: "02",
    title: "ResolveAI triages & analyzes",
    description:
      "The AI Resolution Copilot summarizes the thread, detects sentiment, and recommends the next best action.",
  },
  {
    step: "03",
    title: "Agent reviews & resolves",
    description:
      "Support engineers edit or regenerate the AI draft, send the reply, and update ticket status in one click.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-24 border-b border-border/60 bg-muted/20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            How It Works
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            From intake to resolution in three steps.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="rounded-lg border border-border bg-card p-6 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-primary">
                  STEP {s.step}
                </span>
                <h3 className="mt-3 text-base font-semibold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* AI Capabilities Highlight */}
        <div
          id="ai-capabilities"
          className="mt-16 rounded-xl border border-border bg-card p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7 space-y-4">
            <Badge variant="default" className="gap-1.5">
              <Sparkles className="h-3 w-3" />
              AI Resolution Copilot
            </Badge>
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
              Context-aware assistance right beside every conversation.
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Instead of forcing agents to switch tools or write repetitive
              explanations from scratch, ResolveAI&apos;s side-panel Copilot
              extracts the core issue and drafts a clear, empathetic reply.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-sm text-foreground">
              {[
                "1-click complaint summary",
                "Real-time sentiment detection",
                "Predicted category & priority",
                "Regenerate, edit & copy drafts",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link href="/admin/inbox">
                <Button className="gap-2">
                  Try AI Copilot in Inbox
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-border bg-muted/40 p-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-foreground flex items-center gap-1.5">
                <MessageSquarePlus className="h-3.5 w-3.5 text-primary" />
                Copilot Telemetry
              </span>
              <span className="font-mono text-muted-foreground">v1.0</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between rounded-md border border-border bg-background px-3 py-2">
                <span className="text-muted-foreground">Sentiment</span>
                <span className="font-medium text-amber-600 dark:text-amber-400">
                  Frustrated (Urgent)
                </span>
              </div>
              <div className="flex justify-between rounded-md border border-border bg-background px-3 py-2">
                <span className="text-muted-foreground">Predicted Category</span>
                <span className="font-medium">Billing</span>
              </div>
              <div className="flex justify-between rounded-md border border-border bg-background px-3 py-2">
                <span className="text-muted-foreground">Next Action</span>
                <span className="font-medium text-primary">
                  Refund duplicate charge
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
