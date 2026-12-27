import * as React from "react";
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export type AlertVariant = "info" | "success" | "warning" | "destructive";

const ALERT_STYLES: Record<AlertVariant, string> = {
  info: "border-primary/20 bg-primary/5 text-foreground",
  success: "border-emerald-500/30 bg-emerald-500/10 text-foreground",
  warning: "border-accent/50 bg-accent/15 text-foreground",
  destructive: "border-danger/35 bg-danger/10 text-foreground",
};

const ALERT_ICONS: Record<AlertVariant, React.ComponentType<{ className?: string }>> = {
  info: Info,
  success: CheckCircle2,
  warning: TriangleAlert,
  destructive: AlertCircle,
};

const ALERT_ICON_COLOR: Record<AlertVariant, string> = {
  info: "text-primary dark:text-sky-300",
  success: "text-emerald-600 dark:text-emerald-300",
  warning: "text-[#9A6F14] dark:text-[#F4D285]",
  destructive: "text-danger dark:text-red-300",
};

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title?: string;
}

export function Alert({
  variant = "info",
  title,
  children,
  className,
  ...props
}: AlertProps) {
  const Icon = ALERT_ICONS[variant];
  return (
    <div
      role={variant === "destructive" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-3 rounded-xl border p-4 text-sm",
        ALERT_STYLES[variant],
        className
      )}
      {...props}
    >
      <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", ALERT_ICON_COLOR[variant])} />
      <div className="min-w-0 flex-1 space-y-1">
        {title ? <p className="font-semibold leading-5">{title}</p> : null}
        <div className="text-muted-foreground leading-5">{children}</div>
      </div>
    </div>
  );
}
