import {
  Activity,
  Command,
  Inbox,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const FEATURES = [
  {
    icon: Inbox,
    title: "Unified Smart Inbox",
    description:
      "Filter by status, priority, or category and inspect full customer context without ever leaving the queue.",
  },
  {
    icon: Sparkles,
    title: "AI Resolution Copilot",
    description:
      "Instant complaint summaries, sentiment detection, and editable response drafts tailored to each ticket.",
  },
  {
    icon: Activity,
    title: "Real-Time SLA Telemetry",
    description:
      "Track open, pending, and resolved volume alongside average resolution time across your entire team.",
  },
  {
    icon: Command,
    title: "Keyboard-First Speed",
    description:
      "Press Ctrl/Cmd + K from anywhere to jump between tickets, switch workspaces, or toggle themes.",
  },
  {
    icon: Layers,
    title: "Dedicated Customer Portal",
    description:
      "Give customers a clean self-service portal to submit complaints, track progress, and reply in real time.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-Ready Architecture",
    description:
      "Cleanly structured for Supabase PostgreSQL, row-level security, and server-side OpenAI orchestration.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-24 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Product Features
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Built for support teams that move like engineering teams.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            Every workflow is stripped of clutter so agents spend less time
            clicking tabs and more time resolving customer issues.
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
