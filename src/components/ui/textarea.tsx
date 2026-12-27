import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError = false, ...props }, ref) => (
    <textarea
      ref={ref}
      aria-invalid={hasError || props["aria-invalid"]}
      className={cn(
        "flex min-h-24 w-full rounded-lg border bg-surface px-3 py-2 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/70",
        "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:cursor-not-allowed disabled:opacity-50",
        hasError
          ? "border-danger focus-visible:ring-danger"
          : "border-border focus-visible:ring-primary",
        className
      )}
      {...props}
    />
  )
);

Textarea.displayName = "Textarea";
