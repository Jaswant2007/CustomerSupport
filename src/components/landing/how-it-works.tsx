import { ArrowRight, Check, History } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const STEPS = [
  {
    step: "01",
    title: "Customer submits a request",
    description:
      "Customers log requests in their chosen language through the Customer Portal and receive a ticket reference with clear status stages.",
  },
  {
    step: "02",
    title: "Team reviews original & translated context",
    description:
      "Agents can switch between the original message and translated view, verify sensitive billing or security requests, and check company policy.",
  },
  {
    step: "03",
    title: "Agent edits and sends the reply",
    description:
      "AI-assisted reply suggestions are reviewed and edited by a team member before anything is sent to the customer.",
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
            From intake to verified resolution.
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

        {/* Multilingual Side-by-Side & Review History Highlight */}
        <div
          id="ai-capabilities"
          className="mt-16 rounded-xl border border-border bg-card p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-6 space-y-4">
            <Badge variant="outline" className="gap-1.5">
              Original + Translated View
            </Badge>
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
              Review suggested replies and send them when they are ready.
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The original customer message is always preserved for audit and
              context. Sensitive topics like refunds or security alerts are
              flagged for human verification so AI never claims an unverified
              action.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-sm text-foreground">
              {[
                "Original message preserved",
                "Language labels (no flags)",
                "Human review for refunds",
                "AI activity and review history",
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
                  Open Support Inbox
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            {/* Side-by-side Original + Translated Example */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-lg border border-border bg-muted/30 p-3.5 space-y-1.5">
                <span className="text-[11px] font-semibold text-foreground">
                  Original (Spanish)
                </span>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  &ldquo;Desde las 06:00 UTC nuestro servidor no recibe los
                  eventos de ticket.updated.&rdquo;
                </p>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3.5 space-y-1.5">
                <span className="text-[11px] font-semibold text-foreground">
                  Translated (English)
                </span>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  &ldquo;Since 06:00 UTC our server is not receiving
                  ticket.updated events.&rdquo;
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground flex items-center gap-1.5">
                  <History className="h-3.5 w-3.5 text-primary" />
                  AI activity and review history
                </span>
                <span className="text-[11px] text-muted-foreground">
                  Sample log
                </span>
              </div>
              <div className="flex justify-between rounded-md border border-border bg-background px-3 py-2 text-xs">
                <span className="text-muted-foreground">Policy check</span>
                <span className="font-medium text-amber-600 dark:text-amber-400">
                  Flagged for human verification
                </span>
              </div>
              <div className="flex justify-between rounded-md border border-border bg-background px-3 py-2 text-xs">
                <span className="text-muted-foreground">Target metric</span>
                <span className="font-medium">
                  Track response and resolution targets
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
