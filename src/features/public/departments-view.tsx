"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Cpu } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { PUBLIC_DEPARTMENTS } from "@/data/public-demo-data";
import { useLocale } from "@/i18n/use-locale";

type DeptFilter = "all" | "pilot" | "planned";

export function DepartmentsView() {
  const { t } = useLocale();
  const [filter, setFilter] = React.useState<DeptFilter>("all");

  const filtered = PUBLIC_DEPARTMENTS.filter((dept) =>
    filter === "all" ? true : dept.status === filter
  );

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow={`Pilot Context · ${INSTITUTION_CONFIG.pilotDepartment.code}`}
        title={t("departments.title")}
        description={t("departments.subtitle")}
        actions={
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter departments">
            {(
              [
                { id: "all", label: "All" },
                { id: "pilot", label: "Active Pilot" },
                { id: "planned", label: "Future Expansion" },
              ] as const
            ).map((option) => (
              <Button
                key={option.id}
                variant={filter === option.id ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(option.id)}
              >
                {option.label}
              </Button>
            ))}
          </div>
        }
      />

      <Alert variant="info" title="Configurable Placeholder Codes">
        Department codes (including <code>{INSTITUTION_CONFIG.pilotDepartment.code}</code>)
        and focus areas are editable prototype placeholders loaded from{" "}
        <code>src/config/institution.ts</code> and <code>src/data/public-demo-data.ts</code>{" "}
        — not official university department codes or intake claims.
      </Alert>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((dept) => {
          const isPilot = dept.status === "pilot";
          return (
            <Card
              key={dept.id}
              className={
                isPilot
                  ? "flex flex-col justify-between border-secondary ring-1 ring-secondary/30 shadow-md"
                  : "flex flex-col justify-between"
              }
            >
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={
                        isPilot
                          ? "flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-white"
                          : "flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-muted-foreground"
                      }
                    >
                      {isPilot ? (
                        <Cpu className="h-5 w-5" />
                      ) : (
                        <Building2 className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <CardTitle>{dept.name}</CardTitle>
                      <p className="font-mono text-xs text-secondary">{dept.code}</p>
                    </div>
                  </div>
                  <Badge variant={isPilot ? "gold" : "default"}>
                    {isPilot ? "Active Pilot" : "Future Phase"}
                  </Badge>
                </div>
                <CardDescription className="mt-3 text-sm leading-relaxed">
                  {dept.summary}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Sample Focus Areas (Placeholder)
                </p>
                <ul className="space-y-1.5">
                  {dept.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2 text-sm text-foreground"
                    >
                      <CheckCircle2
                        className={
                          isPilot
                            ? "h-4 w-4 shrink-0 text-secondary"
                            : "h-4 w-4 shrink-0 text-muted-foreground"
                        }
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="border-t border-border/70 pt-4">
                {isPilot ? (
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href="/academics"
                      className={buttonClasses({ variant: "secondary", size: "sm" })}
                    >
                      Academics Outline <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/faculty-directory"
                      className={buttonClasses({ variant: "outline", size: "sm" })}
                    >
                      Demo Faculty
                    </Link>
                  </div>
                ) : (
                  <span className="text-xs text-muted-foreground">
                    Template ready for multi-department rollout after pilot approval.
                  </span>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
