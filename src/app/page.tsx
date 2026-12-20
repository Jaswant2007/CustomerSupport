"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Globe,
  Inbox,
  LifeBuoy,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

export default function LandingPage() {
  const { t } = useOrvexaStore();

  const features = [
    { icon: Inbox, title: t.landing.feature1Title, desc: t.landing.feature1Desc },
    { icon: Sparkles, title: t.landing.feature2Title, desc: t.landing.feature2Desc },
    { icon: BookOpen, title: t.landing.feature3Title, desc: t.landing.feature3Desc },
    { icon: BarChart3, title: t.landing.feature4Title, desc: t.landing.feature4Desc },
    { icon: LifeBuoy, title: t.landing.feature5Title, desc: t.landing.feature5Desc },
    { icon: ShieldCheck, title: t.landing.feature6Title, desc: t.landing.feature6Desc },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border/60 pt-14 pb-20 sm:pt-22 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <Badge variant="outline" className="mb-5 gap-1.5 px-3 py-1 text-xs">
                <Globe className="h-3.5 w-3.5 text-primary" />
                <span>English · தமிழ் · हिन्दी · Deutsch · Français</span>
              </Badge>

              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-foreground leading-[1.15]">
                {t.landing.heroHeadline}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
                {t.landing.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link href="/admin/inbox" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto gap-2">
                    {t.landing.primaryCta}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="#how-it-works" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    {t.landing.secondaryCta}
                  </Button>
                </a>
              </div>

              <p className="mt-4 text-xs text-muted-foreground">
                {t.landing.trustNote}
              </p>
            </div>
          </div>
        </section>

        {/* Bidirectional Multilingual Conversation Flow */}
        <section
          id="how-it-works"
          className="border-b border-border/60 bg-muted/20 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                {t.landing.flowTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                {t.landing.flowSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-lg border border-border bg-card p-5 space-y-2">
                <Badge variant="info">{t.landing.flowStep1Label}</Badge>
                <p className="text-base font-medium text-foreground pt-1">
                  &ldquo;{t.landing.flowStep1Text}&rdquo;
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-5 space-y-2">
                <Badge variant="secondary">{t.landing.flowStep2Label}</Badge>
                <p className="text-base font-medium text-foreground pt-1">
                  &ldquo;{t.landing.flowStep2Text}&rdquo;
                </p>
              </div>
              <div className="rounded-lg border border-primary/30 bg-primary/[0.04] p-5 space-y-2">
                <Badge variant="default">{t.landing.flowStep3Label}</Badge>
                <p className="text-sm font-medium text-foreground pt-1">
                  &ldquo;{t.landing.flowStep3Text}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                {t.landing.featuresTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                {t.landing.featuresSubtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-lg border border-border bg-card p-6 space-y-3"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-muted/50 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <Logo href="/" />
            <p className="mt-1.5 text-xs text-muted-foreground">
              {t.landing.footerCopy}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
            <Link href="/admin" className="hover:text-foreground">
              {t.nav.adminWorkspace}
            </Link>
            <Link href="/admin/inbox" className="hover:text-foreground">
              {t.nav.inbox}
            </Link>
            <Link href="/portal" className="hover:text-foreground">
              {t.nav.customerPortal}
            </Link>
            <Link href="/login" className="hover:text-foreground">
              {t.nav.signIn}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
