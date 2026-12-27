import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type StatTone = "navy" | "teal" | "gold" | "neutral";

const TONE_CLASSES: Record<StatTone, string> = {
  navy: "bg-primary/10 text-primary dark:bg-primary/25 dark:text-sky-200",
  teal: "bg-secondary/10 text-secondary dark:bg-secondary/25 dark:text-emerald-200",
  gold: "bg-accent/20 text-[#7A5912] dark:bg-accent/20 dark:text-[#F4D285]",
  neutral: "bg-muted text-muted-foreground",
};

export interface StatCardProps {
  label: string;
  value: string;
  caption?: string;
  icon: React.ReactNode;
  tone?: StatTone;
  className?: string;
}

export function StatCard({
  label,
  value,
  caption,
  icon,
  tone = "navy",
  className,
}: StatCardProps) {
  return (
    <Card className={cn("transition-shadow hover:shadow-md", className)}>
      <CardContent className="flex items-start justify-between gap-4 p-5">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </p>
          <p className="text-2xl font-bold tracking-tight text-foreground break-words">
            {value}
          </p>
          {caption ? (
            <p className="text-xs text-muted-foreground leading-relaxed">{caption}</p>
          ) : null}
        </div>
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
            TONE_CLASSES[tone]
          )}
          aria-hidden="true"
        >
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}
