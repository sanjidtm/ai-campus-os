import { cn } from "@/lib/utils";

export interface MiniBarDatum {
  id: string;
  label: string;
  sublabel?: string;
  value: number;
  maxValue?: number;
  displayValue: string;
  tone?: "navy" | "teal" | "gold" | "danger";
}

const BAR_COLORS: Record<NonNullable<MiniBarDatum["tone"]>, string> = {
  navy: "bg-primary",
  teal: "bg-secondary",
  gold: "bg-accent",
  danger: "bg-danger",
};

/**
 * Accessible CSS/SVG horizontal bar chart derived from shared demo data.
 * Works cleanly in light & dark modes without extra charting bundle weight.
 */
export function MiniBarChart({
  data,
  ariaLabel,
}: {
  data: readonly MiniBarDatum[];
  ariaLabel: string;
}) {
  return (
    <div role="img" aria-label={ariaLabel} className="space-y-3.5">
      {data.map((item) => {
        const max = item.maxValue && item.maxValue > 0 ? item.maxValue : 100;
        const pct = Math.max(0, Math.min(100, (item.value / max) * 100));
        const tone = item.tone ?? "teal";

        return (
          <div key={item.id} className="space-y-1">
            <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm">
              <div className="min-w-0">
                <span className="font-medium text-foreground break-words block leading-snug">
                  {item.label}
                </span>
                {item.sublabel ? (
                  <span className="text-[11px] text-muted-foreground">
                    {item.sublabel}
                  </span>
                ) : null}
              </div>
              <span className="shrink-0 font-mono text-xs font-semibold text-foreground tabular-nums">
                {item.displayValue}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={cn("h-full rounded-full transition-all duration-300", BAR_COLORS[tone])}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
