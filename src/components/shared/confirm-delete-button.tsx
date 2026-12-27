"use client";

import * as React from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/use-locale";

export function ConfirmDeleteButton({
  itemLabel,
  onConfirm,
}: {
  itemLabel: string;
  onConfirm: () => void;
}) {
  const { t, tf } = useLocale();
  const [confirming, setConfirming] = React.useState(false);

  if (confirming) {
    return (
      <div className="inline-flex flex-wrap items-center gap-1.5">
        <Button
          type="button"
          variant="destructive"
          size="sm"
          className="h-9 sm:h-8 px-2.5 text-xs"
          onClick={() => {
            onConfirm();
            setConfirming(false);
          }}
        >
          {t("common.confirm")}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-9 sm:h-8 px-2.5 text-xs"
          onClick={() => setConfirming(false)}
        >
          {t("common.cancel")}
        </Button>
      </div>
    );
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className="h-9 sm:h-8 px-2.5 text-xs text-danger hover:bg-danger/10 hover:text-danger"
      aria-label={tf("common.deleteItemAria", { item: itemLabel })}
      onClick={() => setConfirming(true)}
    >
      <Trash2 className="h-3.5 w-3.5" />
      {t("common.delete")}
    </Button>
  );
}
