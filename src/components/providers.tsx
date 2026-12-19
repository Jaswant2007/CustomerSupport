"use client";

import * as React from "react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { ResolveProvider } from "@/hooks/use-resolve-store";
import { CommandPalette } from "@/components/layout/command-palette";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <ResolveProvider>
        {children}
        <CommandPalette />
        <Toaster position="bottom-right" richColors closeButton />
      </ResolveProvider>
    </ThemeProvider>
  );
}
