"use client";

import * as React from "react";
import { CheckCircle2, RotateCcw, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";
import { cn } from "@/lib/utils";

export function HeroDemo() {
  const { t } = useOrvexaStore();
  const [step, setStep] = React.useState<1 | 2 | 3 | 4>(1);
  const [approved, setApproved] = React.useState(false);

  const steps = [
    { id: 1 as const, label: t.landing.demoStep1 },
    { id: 2 as const, label: t.landing.demoStep2 },
    { id: 3 as const, label: t.landing.demoStep3 },
    { id: 4 as const, label: t.landing.demoStep4 },
  ];

  const handleApprove = () => {
    setApproved(true);
    setStep(4);
  };

  const handleReplay = () => {
    setApproved(false);
    setStep(1);
  };

  return (
    <div className="mt-12 rounded-xl border border-border bg-card shadow-sm overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/50 px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-medium text-foreground">
          <span>ORV-1042</span>
          <span className="text-muted-foreground">·</span>
          <span className="text-muted-foreground">Karthik Sundaram</span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="warning">{t.landing.demoLabel}</Badge>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleReplay}
            className="min-h-[44px] sm:min-h-[32px] gap-1.5 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.landing.demoReplayBtn}
          </Button>
        </div>
      </div>

      {/* Interactive Step Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-border bg-muted/20">
        {steps.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setStep(s.id);
              if (s.id === 4) setApproved(true);
            }}
            className={cn(
              "min-h-[44px] px-3 py-2.5 text-left text-xs font-medium transition-colors duration-150 border-b-2 cursor-pointer",
              step >= s.id
                ? "border-primary text-foreground bg-background"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Live Demo Body */}
      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Incoming Message + Translation */}
        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-lg border border-border bg-background p-4 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span>{t.common.original} · தமிழ் (Tamil)</span>
              <span>09:42</span>
            </div>
            <p className="text-base font-medium text-foreground">
              &ldquo;எனது ஆர்டர் இன்னும் வரவில்லை&rdquo;
            </p>
          </div>

          {step >= 2 && (
            <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-1.5 transition-opacity duration-150">
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>{t.common.translated} · English</span>
                <span>{t.common.verifiedPolicy}</span>
              </div>
              <p className="text-sm text-foreground">
                &ldquo;My order has not arrived yet.&rdquo;
              </p>
            </div>
          )}

          {step === 1 && (
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep(2)}
              className="min-h-[44px] text-xs"
            >
              {t.landing.demoStep2}
            </Button>
          )}
        </div>

        {/* AI Draft + Agent Approval */}
        <div className="lg:col-span-6 space-y-3">
          {step < 3 ? (
            <div className="rounded-lg border border-dashed border-border p-6 text-center space-y-3">
              <p className="text-xs text-muted-foreground">
                {t.inbox.aiSummary}: Order Delay & Carrier Verification Guide
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(3)}
                className="min-h-[44px] text-xs"
              >
                {t.landing.demoStep3}
              </Button>
            </div>
          ) : (
            <div className="rounded-lg border border-primary/30 bg-primary/[0.04] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-foreground">
                  {t.inbox.aiTitle} · தமிழ் (Tamil)
                </span>
                <Badge variant={approved ? "success" : "warning"}>
                  {approved
                    ? t.landing.demoApprovedBadge
                    : t.common.humanReviewRequired}
                </Badge>
              </div>

              <p className="text-xs text-muted-foreground">
                English: &ldquo;Our team is checking your order tracking ID now and
                will update you shortly.&rdquo;
              </p>

              <p className="rounded-md border border-border bg-background p-3 text-sm text-foreground leading-relaxed">
                &ldquo;வணக்கம் கார்த்திக், உங்கள் ஆர்டர் கண்காணிப்பு விவரங்களை
                எங்கள் குழு இப்போது சரிபார்க்கிறது. விரைவில் தகவல் தருவோம்.&rdquo;
              </p>

              {!approved ? (
                <Button
                  type="button"
                  onClick={handleApprove}
                  className="w-full min-h-[44px] gap-2 text-xs"
                >
                  <Send className="h-3.5 w-3.5" />
                  {t.landing.demoApproveBtn}
                </Button>
              ) : (
                <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400 pt-1">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{t.landing.demoApprovedBadge}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
