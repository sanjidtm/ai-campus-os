"use client";

import * as React from "react";
import { Mail, Search, UserRound } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { FICTIONAL_FACULTY_PROFILES } from "@/data/public-demo-data";
import { useLocale } from "@/i18n/use-locale";

export function FacultyDirectoryView() {
  const { t } = useLocale();
  const [query, setQuery] = React.useState("");
  const [specialization, setSpecialization] = React.useState("all");

  const specializations = React.useMemo(
    () => Array.from(new Set(FICTIONAL_FACULTY_PROFILES.map((item) => item.specialization))),
    []
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return FICTIONAL_FACULTY_PROFILES.filter((profile) => {
      const matchesSpec =
        specialization === "all" || profile.specialization === specialization;
      const matchesQuery =
        !q ||
        profile.displayLabel.toLowerCase().includes(q) ||
        profile.specialization.toLowerCase().includes(q) ||
        profile.roleTitle.toLowerCase().includes(q) ||
        profile.demoEmail.toLowerCase().includes(q);
      return matchesSpec && matchesQuery;
    });
  }, [query, specialization]);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow={t("facultyDir.eyebrow")}
        title={t("faculty.title")}
        description={t("faculty.subtitle")}
      />

      <Alert variant="warning" title={t("facultyDir.noticeTitle")}>
        {t("facultyDir.noticeBody")}
      </Alert>

      <div className="grid gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-12">
        <div className="relative sm:col-span-6 lg:col-span-7">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label={t("facultyDir.searchAria")}
            placeholder={t("facultyDir.searchPlaceholder")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-9"
          />
        </div>
        <div className="sm:col-span-4 lg:col-span-3">
          <Select
            aria-label={t("facultyDir.specAria")}
            value={specialization}
            onChange={(event) => setSpecialization(event.target.value)}
          >
            <option value="all">{t("facultyDir.allSpecs")}</option>
            {specializations.map((spec) => (
              <option key={spec} value={spec}>
                {spec}
              </option>
            ))}
          </Select>
        </div>
        <div className="sm:col-span-2 flex items-center">
          <Button
            variant="ghost"
            size="sm"
            className="w-full h-10 sm:h-9"
            onClick={() => {
              setQuery("");
              setSpecialization("all");
            }}
          >
            {t("common.clear")}
          </Button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<UserRound className="h-5 w-5" />}
          title={t("facultyDir.emptyTitle")}
          description={t("facultyDir.emptyDesc")}
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuery("");
                setSpecialization("all");
              }}
            >
              {t("common.resetFilters")}
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((profile) => (
            <Card key={profile.id} className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white"
                    aria-hidden="true"
                  >
                    {profile.avatarInitials}
                  </div>
                  <div className="min-w-0">
                    <CardTitle className="text-base">{profile.displayLabel}</CardTitle>
                    <CardDescription className="text-xs">
                      {profile.roleTitle}
                    </CardDescription>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Badge variant="gold" className="text-[10px]">
                    {t("facultyDir.fictionalBadge")}
                  </Badge>
                  <Badge variant="teal" className="text-[11px]">
                    {profile.specialization}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-xs text-muted-foreground">
                <p>{profile.departmentName}</p>
                <p>{profile.availabilityLabel}</p>
                <p className="flex items-center gap-1.5 font-mono text-secondary pt-1 break-all">
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  {profile.demoEmail}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
