"use client";

import { Lock, Wallet } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { RouteGuard } from "@/features/auth/route-guard";
import { usePortalData } from "@/features/portal/portal-data-provider";

export function ParentFeesView() {
  return (
    <RouteGuard route="/parent/fees" routeTitle="Fees Demo Status" allowedRoles={["parent"]}>
      <ParentFeesContent />
    </RouteGuard>
  );
}

function ParentFeesContent() {
  const { data } = usePortalData();

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Demo Status Only · No Payments"
        title="Fees Demo Status"
        description={`Placeholder fee line items for ${data.studentProfile.displayName} (${data.studentProfile.registerCode}).`}
      />

      <Alert variant="warning" title="Real Payments Disabled in Phase 1">
        This screen shows <strong>placeholder fee statuses only</strong>. No real payment
        gateway is connected, no card/bank details are collected, and no official fee
        amounts are claimed.
      </Alert>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.fees.map((fee) => (
          <Card key={fee.id} className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <Wallet className="h-4 w-4 text-secondary" />
                <Badge
                  variant={
                    fee.status === "paid_demo"
                      ? "success"
                      : fee.status === "due_demo"
                        ? "gold"
                        : "outline"
                  }
                >
                  {fee.status === "paid_demo"
                    ? "Paid (Demo)"
                    : fee.status === "due_demo"
                      ? "Due (Demo)"
                      : "Upcoming (Demo)"}
                </Badge>
              </div>
              <CardTitle className="mt-2">{fee.title}</CardTitle>
              <CardDescription>{fee.termLabel}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-lg border border-border bg-background/60 p-3 text-xs space-y-1">
                <p className="font-semibold text-foreground">{fee.amountLabel}</p>
                <p className="text-muted-foreground">{fee.dueLabel}</p>
              </div>
              <p className="text-xs text-muted-foreground">{fee.note}</p>
              {fee.status !== "paid_demo" ? (
                <Button
                  disabled
                  variant="outline"
                  size="sm"
                  className="w-full"
                  title="Payments are disabled in Phase 1 DEMO MODE"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Demo Only — Payments Disabled
                </Button>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
