"use client";

import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LOCALE_LABELS } from "@/i18n/config";
import { useLocale } from "@/i18n/use-locale";

export function LanguageToggle() {
  const { locale, toggleLocale } = useLocale();
  const nextLocale = locale === "en" ? "ml" : "en";

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLocale}
      aria-label={`Switch language to ${LOCALE_LABELS[nextLocale].native}`}
      title={`Switch language to ${LOCALE_LABELS[nextLocale].native}`}
      className="h-9 px-2.5 font-medium"
    >
      <Languages className="h-4 w-4 text-secondary" />
      <span className="hidden sm:inline">{LOCALE_LABELS[locale].native}</span>
      <span className="sm:hidden">{LOCALE_LABELS[locale].short}</span>
    </Button>
  );
}
