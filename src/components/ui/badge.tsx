import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "default"
  | "navy"
  | "teal"
  | "gold"
  | "success"
  | "warning"
  | "destructive"
  | "outline";

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  default: "bg-muted text-muted-foreground border-transparent",
  navy: "bg-primary/10 text-primary border-primary/20 dark:bg-primary/25 dark:text-sky-100 dark:border-primary/40",
  teal: "bg-secondary/10 text-secondary border-secondary/20 dark:bg-secondary/25 dark:text-emerald-200 dark:border-secondary/40",
  gold: "bg-accent/20 text-[#7A5912] border-accent/40 dark:bg-accent/20 dark:text-[#F4D285] dark:border-accent/40",
  success: "bg-emerald-500/10 text-emerald-700 border-emerald-500/25 dark:text-emerald-300",
  warning: "bg-amber-500/15 text-amber-800 border-amber-500/30 dark:text-amber-300",
  destructive: "bg-danger/10 text-danger border-danger/25 dark:text-red-300",
  outline: "bg-transparent text-foreground border-border",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium leading-4 whitespace-normal sm:whitespace-nowrap",
        BADGE_CLASSES[variant],
        className
      )}
      {...props}
    />
  );
}
