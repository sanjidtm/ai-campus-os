import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", hasError = false, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      aria-invalid={hasError || props["aria-invalid"]}
      className={cn(
        "flex h-10 w-full rounded-lg border bg-surface px-3 py-2 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/70",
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

Input.displayName = "Input";
