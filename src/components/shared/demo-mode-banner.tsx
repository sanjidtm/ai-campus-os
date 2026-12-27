"use client";

import { FlaskConical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLocale } from "@/i18n/use-locale";

export function DemoModeBanner({ compact = false }: { compact?: boolean }) {
  const { t } = useLocale();

  if (compact) {
    return (
      <Badge variant="gold" className="uppercase tracking-wide font-semibold">
        <FlaskConical className="h-3 w-3" />
        {t("common.demoMode")}
      </Badge>
    );
  }

  return (
    <div
      role="note"
      className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-accent/40 bg-accent/15 px-4 py-2.5 text-xs sm:text-sm text-foreground"
    >
      <Badge variant="gold" className="uppercase tracking-wide font-semibold">
        <FlaskConical className="h-3 w-3" />
        {t("common.demoMode")}
      </Badge>
      <span className="text-muted-foreground">{t("common.demoNotice")}</span>
    </div>
  );
}
