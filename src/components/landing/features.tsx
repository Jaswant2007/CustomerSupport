import {
  BarChart3,
  Globe,
  Inbox,
  MessageSquare,
  Settings,
  ShieldCheck,
} from "lucide-react";

const FEATURES = [
  {
    icon: Inbox,
    title: "Support inbox",
    description:
      "Keep every customer request in one organised workspace. Filter by status, priority, or category and view full thread history.",
  },
  {
    icon: MessageSquare,
    title: "Reply suggestions",
    description:
      "Review suggested replies and ticket summaries grounded in your company's knowledge docs, and edit them before sending.",
  },
  {
    icon: Globe,
    title: "Language support",
    description:
      "View the original customer message alongside a translated view, correct detected languages, and prepare replies in the customer's language.",
  },
  {
    icon: BarChart3,
    title: "Team reporting",
    description:
      "Track response and resolution targets from a single source of truth computed directly from active company tickets.",
  },
  {
    icon: Settings,
    title: "Company settings",
    description:
      "Manage supported languages, approved company glossary terms, and internal knowledge documents per workspace.",
  },
  {
    icon: ShieldCheck,
    title: "Tenant isolation & audit logs",
    description:
      "Keep company records separated and log every status change, reply, and AI suggestion review for accountability.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-24 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            What You Can Do
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Practical tools for every step of a customer request.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            Each part of the workspace has a clear job—so agents can verify
            facts, translate safely, and send accurate replies.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-muted/50 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
