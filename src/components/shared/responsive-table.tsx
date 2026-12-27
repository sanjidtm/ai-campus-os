import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Accessible horizontal scroll wrapper for dense data tables on mobile/tablet widths.
 */
export function ResponsiveTableRegion({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn(
        "w-full max-w-full overflow-x-auto rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
        className
      )}
    >
      {children}
    </div>
  );
}
