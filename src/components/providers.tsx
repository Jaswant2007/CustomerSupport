"use client";

import * as React from "react";
import { ThemeProvider } from "next-themes";
import { NextIntlClientProvider } from "next-intl";
import { Toaster } from "sonner";
import { OrvexaProvider, useOrvexaStore } from "@/hooks/use-orvexa-store";
import { CommandPalette } from "@/components/layout/command-palette";
import { ScriptFontLoader } from "@/components/layout/script-font-loader";

function IntlBridge({ children }: { children: React.ReactNode }) {
  const { locale, t } = useOrvexaStore();
  return (
    <NextIntlClientProvider locale={locale} messages={t}>
      <ScriptFontLoader locale={locale} />
      {children}
      <CommandPalette />
      <Toaster position="bottom-right" richColors closeButton />
    </NextIntlClientProvider>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <OrvexaProvider>
        <IntlBridge>{children}</IntlBridge>
      </OrvexaProvider>
    </ThemeProvider>
  );
}
