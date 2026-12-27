"use client";

import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LOCALE_LABELS } from "@/i18n/config";
import { useLocale } from "@/i18n/use-locale";

export function LanguageToggle() {
  const { locale, toggleLocale, tf } = useLocale();
  const nextLocale = locale === "en" ? "ml" : "en";
  const ariaLabel = tf("common.switchLanguageAria", {
    language: LOCALE_LABELS[nextLocale].native,
  });

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLocale}
      aria-label={ariaLabel}
      title={ariaLabel}
      className="h-9 px-2.5 font-medium shrink-0"
    >
      <Languages className="h-4 w-4 text-secondary shrink-0" />
      <span className="hidden sm:inline">{LOCALE_LABELS[locale].native}</span>
      <span className="sm:hidden">{LOCALE_LABELS[locale].short}</span>
    </Button>
  );
}
