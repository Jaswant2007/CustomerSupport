import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const PLANS = [
  {
    name: "Starter",
    price: "$29",
    period: "/mo",
    description: "For early-stage startups organizing customer requests.",
    features: [
      "Up to 3 support agents",
      "Smart Ticket Inbox",
      "Customer self-service portal",
      "Email notifications",
    ],
    cta: "Start with Starter",
    href: "/register",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$79",
    period: "/mo",
    description: "For scaling SaaS teams needing AI-assisted triage.",
    features: [
      "Up to 15 support agents",
      "AI Resolution Copilot",
      "Sentiment & priority prediction",
      "Interactive SLA analytics",
      "Ctrl/Cmd + K command palette",
    ],
    cta: "Get Started",
    href: "/register",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Dedicated infrastructure, SAML SSO, and custom SLAs.",
    features: [
      "Unlimited agents & workspaces",
      "Custom AI tone & knowledge base",
      "Dedicated Supabase / Postgres",
      "Audit logs & 99.99% SLA",
    ],
    cta: "Explore Demo",
    href: "/admin",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-24 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Pricing
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Simple, transparent plans for every stage.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Sample SaaS tiers. Try the full interactive prototype free today.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl border p-6 flex flex-col justify-between ${
                plan.highlighted
                  ? "border-primary bg-card shadow-md ring-1 ring-primary/20"
                  : "border-border bg-card"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-foreground">
                    {plan.name}
                  </h3>
                  {plan.highlighted && <Badge variant="default">Popular</Badge>}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-semibold tracking-tight text-foreground">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-sm text-muted-foreground">
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {plan.description}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-foreground/90">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link href={plan.href}>
                  <Button
                    variant={plan.highlighted ? "default" : "outline"}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
