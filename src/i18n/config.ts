import type { Locale } from "@/types";

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_LABELS: Record<Locale, { short: string; native: string }> = {
  en: { short: "EN", native: "English" },
  ml: { short: "ML", native: "മലയാളം" },
};
