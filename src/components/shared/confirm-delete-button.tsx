"use client";

import * as React from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ConfirmDeleteButton({
  itemLabel,
  onConfirm,
}: {
  itemLabel: string;
  onConfirm: () => void;
}) {
  const [confirming, setConfirming] = React.useState(false);

  if (confirming) {
    return (
      <div className="inline-flex items-center gap-1.5">
        <Button
          type="button"
          variant="destructive"
          size="sm"
          className="h-8 px-2.5 text-xs"
          onClick={() => {
            onConfirm();
            setConfirming(false);
          }}
        >
          Confirm
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 px-2.5 text-xs"
          onClick={() => setConfirming(false)}
        >
          Cancel
        </Button>
      </div>
    );
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className="h-8 px-2.5 text-xs text-danger hover:bg-danger/10 hover:text-danger"
      aria-label={`Delete ${itemLabel}`}
      onClick={() => setConfirming(true)}
    >
      <Trash2 className="h-3.5 w-3.5" />
      Delete
    </Button>
  );
}
