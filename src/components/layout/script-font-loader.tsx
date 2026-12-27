"use client";

import * as React from "react";
import { LOCALE_META, type SupportedLocale } from "@/lib/i18n/config";

const SCRIPT_STYLESHEETS: Record<string, string> = {
  tamil:
    "https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;500;600;700&display=swap",
  devanagari:
    "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap",
  arabic:
    "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;500;600;700&display=swap",
};

const SCRIPT_FONT_FAMILY: Record<string, string> = {
  tamil: "'Noto Sans Tamil'",
  devanagari: "'Noto Sans Devanagari'",
  arabic: "'Noto Nastaliq Urdu'",
};

/**
 * Loads per-script Noto fonts only when the active locale requires a non-Latin script.
 */
export function ScriptFontLoader({ locale }: { locale: SupportedLocale }) {
  React.useEffect(() => {
    const script = LOCALE_META[locale]?.script ?? "latin";
    const href = SCRIPT_STYLESHEETS[script];
    if (!href) {
      document.documentElement.style.removeProperty("--font-script-font");
      return;
    }

    const id = `orvexa-font-${script}`;
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = href;
      document.head.appendChild(link);
    }

    document.documentElement.style.setProperty(
      "--font-script-font",
      SCRIPT_FONT_FAMILY[script]
    );
  }, [locale]);

  return null;
}
