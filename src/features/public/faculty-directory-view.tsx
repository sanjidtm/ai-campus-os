"use client";

import * as React from "react";
import { Mail, Search, UserRound } from "lucide-react";
import { PageHeroBanner, Reveal } from "@/components/public/editorial-motion";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { EmptyState } from "@/components/shared/empty-state";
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
    <div className="flex flex-col">
      <PageHeroBanner
        eyebrow={t("facultyDir.eyebrow")}
        title={t("faculty.title")}
        description={t("faculty.subtitle")}
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <Alert variant="warning" title={t("facultyDir.noticeTitle")}>
            {t("facultyDir.noticeBody")}
          </Alert>
        </Reveal>

        <div className="grid gap-3 border border-[var(--ed-rule)] bg-[var(--ed-surface)] p-4 sm:grid-cols-12">
          <div className="relative sm:col-span-6 lg:col-span-7">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ed-ink-muted)]"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label={t("facultyDir.searchAria")}
              placeholder={t("facultyDir.searchPlaceholder")}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="pl-9 rounded-sm"
            />
          </div>
          <div className="sm:col-span-4 lg:col-span-3">
            <Select
              aria-label={t("facultyDir.specAria")}
              value={specialization}
              onChange={(event) => setSpecialization(event.target.value)}
              className="rounded-sm"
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
              variant="outline"
              size="sm"
              className="w-full h-10 sm:h-10 rounded-sm"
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
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((profile, idx) => (
              <Reveal key={profile.id} delayMs={idx * 65}>
                <article className="flex h-full flex-col justify-between border border-[var(--ed-rule)] border-t-4 border-t-[#8C1515] bg-[var(--ed-surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div>
                    <div className="flex items-start gap-3.5">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-[#8C1515] font-editorial-serif text-base font-semibold text-white"
                        aria-hidden="true"
                      >
                        {profile.avatarInitials}
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-editorial-serif text-xl font-semibold text-[var(--ed-ink)] leading-snug">
                          {profile.displayLabel}
                        </h2>
                        <p className="text-xs text-[var(--ed-ink-muted)] mt-0.5">
                          {profile.roleTitle}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      <Badge variant="gold" className="text-[10px]">
                        {t("facultyDir.fictionalBadge")}
                      </Badge>
                      <Badge variant="outline" className="text-[11px]">
                        {profile.specialization}
                      </Badge>
                    </div>
                  </div>
                  <div className="mt-5 space-y-1.5 border-t border-[var(--ed-rule)] pt-4 text-xs text-[var(--ed-ink-muted)]">
                    <p>{profile.departmentName}</p>
                    <p>{profile.availabilityLabel}</p>
                    <p className="flex items-center gap-1.5 font-mono text-[#8C1515] dark:text-[#E0B45B] pt-1 break-all">
                      <Mail className="h-3.5 w-3.5 shrink-0" />
                      {profile.demoEmail}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
