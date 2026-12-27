"use client";

import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { useLocale } from "@/i18n/use-locale";

export default function NotFound() {
  const { t } = useLocale();

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-12">
      <EmptyState
        icon={<Compass className="h-6 w-6 text-secondary" />}
        title={t("notFound.title")}
        description={t("notFound.desc")}
        action={
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <Link href="/" className={buttonClasses({ variant: "default", size: "sm" })}>
              <ArrowLeft className="h-4 w-4" />
              {t("notFound.backHome")}
            </Link>
            <Link
              href="/architecture"
              className={buttonClasses({ variant: "outline", size: "sm" })}
            >
              {t("notFound.viewPlan")}
            </Link>
          </div>
        }
        className="max-w-lg w-full bg-surface"
      />
    </div>
  );
}
