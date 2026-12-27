"use client";

import { Badge } from "@/components/ui/badge";
import { useLocale } from "@/i18n/use-locale";
import type { MilestoneStatus } from "@/types";

export function StatusPill({ status }: { status: MilestoneStatus }) {
  const { t } = useLocale();

  if (status === "completed") {
    return <Badge variant="success">{t("common.completed")}</Badge>;
  }

  if (status === "in_progress") {
    return <Badge variant="gold">{t("common.inProgress")}</Badge>;
  }

  return <Badge variant="default">{t("common.planned")}</Badge>;
}
