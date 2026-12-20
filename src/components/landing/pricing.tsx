import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const ACCESS_OPTIONS = [
  {
    name: "Early Access",
    subtitle: "For teams evaluating ResolveAI",
    description:
      "Explore the interactive workspace with sample company data and test the customer portal and multilingual inbox.",
    features: [
      "Shared support inbox & filters",
      "5-stage customer portal tracking",
      "Multilingual UI & message toggle",
      "Reply suggestions with human review",
    ],
    cta: "Request early access",
    href: "/register",
    highlighted: true,
  },
  {
    name: "Custom Rollout",
    subtitle: "For multi-company or enterprise teams",
    description:
      "Discuss dedicated database isolation, custom company knowledge grounding, and production translation provider setup.",
    features: [
      "Company-scoped PostgreSQL policies",
      "Server-side AI & translation adapters",
      "Approved company terminology glossary",
      "Structured audit event logging",
    ],
    cta: "Contact us",
    href: "/register",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-24 border-b border-border/60">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Early Access & Rollout
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Evaluate the workspace before committing.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Pricing is not final yet. Request early access to test the current
            capabilities or contact us for team rollout details.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACCESS_OPTIONS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl border p-6 flex flex-col justify-between ${
                plan.highlighted
                  ? "border-primary bg-card shadow-sm ring-1 ring-primary/15"
                  : "border-border bg-card"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-foreground">
                    {plan.name}
                  </h3>
                  {plan.highlighted && <Badge variant="default">Available now</Badge>}
                </div>
                <p className="mt-1 text-xs font-medium text-muted-foreground">
                  {plan.subtitle}
                </p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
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
