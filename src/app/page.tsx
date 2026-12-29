"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Languages,
  Lock,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { HeroDemo } from "@/components/landing/hero-demo";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

export default function LandingPage() {
  const { t } = useOrvexaStore();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border pt-14 pb-20 sm:pt-20 sm:pb-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-foreground leading-[1.14]">
                {t.landing.heroHeadline}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
                {t.landing.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link href="/register" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto min-h-[44px] gap-2">
                    {t.nav.getStarted}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="#how-it-works" className="w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto min-h-[44px]"
                  >
                    {t.landing.secondaryCta}
                  </Button>
                </a>
              </div>

              <p className="mt-4 text-xs text-muted-foreground">
                {t.landing.trustNote}
              </p>
            </div>

            <HeroDemo />
          </div>
        </section>

        {/* Three Alternating Feature Sections */}
        <section id="features" className="border-b border-border py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-20">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                {t.landing.featuresTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                {t.landing.featuresSubtitle}
              </p>
            </div>

            {/* Feature 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-primary">
                  <Languages className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold">{t.landing.feature1Title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {t.landing.feature1Desc}
                </p>
              </div>
              <div className="lg:col-span-6 rounded-lg border border-border bg-card p-6 flex items-center gap-4">
                <Languages className="h-8 w-8 text-primary shrink-0" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-foreground">
                    {t.common.original} + {t.common.translated}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t.inbox.detectedLanguage} · {t.inbox.viewOriginal} · {t.inbox.viewTranslated}
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold">{t.landing.feature2Title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {t.landing.feature2Desc}
                </p>
              </div>
              <div className="lg:col-span-6 lg:order-1 rounded-lg border border-border bg-card p-6 flex items-center gap-4">
                <ShieldCheck className="h-8 w-8 text-primary shrink-0" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-foreground">
                    {t.common.humanReviewRequired}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t.inbox.aiKnowledge} · {t.common.verifiedPolicy}
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-primary">
                  <Building2 className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold">{t.landing.feature3Title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {t.landing.feature3Desc}
                </p>
              </div>
              <div className="lg:col-span-6 rounded-lg border border-border bg-card p-6 flex items-center gap-4">
                <Lock className="h-8 w-8 text-primary shrink-0" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-foreground">
                    {t.common.company}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t.dashboard.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="border-b border-border bg-muted/30 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {t.landing.howTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { num: "01", title: t.landing.howStep1Title, desc: t.landing.howStep1Desc },
                { num: "02", title: t.landing.howStep2Title, desc: t.landing.howStep2Desc },
                { num: "03", title: t.landing.howStep3Title, desc: t.landing.howStep3Desc },
              ].map((step) => (
                <div
                  key={step.num}
                  className="rounded-lg border border-border bg-card p-6 space-y-2"
                >
                  <span className="font-mono text-xs font-semibold text-primary">
                    {step.num}
                  </span>
                  <h3 className="text-base font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-b border-border py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {t.landing.faqTitle}
            </h2>
            <div className="divide-y divide-border rounded-lg border border-border bg-card">
              {[
                { q: t.landing.faq1Q, a: t.landing.faq1A },
                { q: t.landing.faq2Q, a: t.landing.faq2A },
                { q: t.landing.faq3Q, a: t.landing.faq3A },
              ].map((item) => (
                <details key={item.q} className="group p-5">
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between text-sm font-semibold text-foreground">
                    <span>{item.q}</span>
                    <Plus className="ml-4 h-4 w-4 text-muted-foreground group-open:rotate-45 transition-transform duration-150 shrink-0" />
                  </summary>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-b border-border py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {t.landing.finalCtaTitle}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {t.landing.finalCtaDesc}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link href="/register">
                <Button size="lg" className="min-h-[44px] gap-2">
                  {t.nav.getStarted}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="min-h-[44px]">
                  {t.nav.signIn}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Orvexa */}
        <section className="bg-muted/30 py-12 border-b border-border">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center space-y-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
              {t.landing.whyOrvexaTitle}
            </h2>
            <p className="text-base sm:text-lg font-medium text-foreground">
              {t.landing.whyOrvexaBody}
            </p>
          </div>
        </section>
      </main>

      <footer className="py-10">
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
