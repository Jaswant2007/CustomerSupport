"use client";

import { RegionLanguagePicker } from "@/components/layout/region-language-picker";

export function LanguageSelector({
  className,
}: {
  className?: string;
  ariaLabel?: string;
}) {
  return <RegionLanguagePicker className={className} />;
}
