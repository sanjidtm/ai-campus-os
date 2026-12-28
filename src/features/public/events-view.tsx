"use client";

import * as React from "react";
import { CalendarDays, MapPin, Megaphone, Search } from "lucide-react";
import { EventEditorialThumb } from "@/components/public/editorial-artwork";
import { PageHeroBanner, Reveal } from "@/components/public/editorial-motion";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/shared/empty-state";
import { DEMO_EVENTS_AND_NOTICES } from "@/data/public-demo-data";
import { useLocale } from "@/i18n/use-locale";
import type { PublicEventCategory } from "@/types";

type EventFilter = "all" | PublicEventCategory;

export function EventsView() {
  const { t } = useLocale();
  const [filter, setFilter] = React.useState<EventFilter>("all");
  const [query, setQuery] = React.useState("");

  const filterOptions: ReadonlyArray<{ id: EventFilter; label: string }> = [
    { id: "all", label: t("eventsDir.filterAll") },
    { id: "event", label: t("eventsDir.filterEvent") },
    { id: "workshop", label: t("eventsDir.filterWorkshop") },
    { id: "announcement", label: t("eventsDir.filterAnnouncement") },
    { id: "notice", label: t("eventsDir.filterNotice") },
  ];

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_EVENTS_AND_NOTICES.filter((item) => {
      const matchesCategory = filter === "all" || item.category === filter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.departmentLabel.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div className="flex flex-col">
      <PageHeroBanner
        eyebrow={t("eventsDir.eyebrow")}
        title={t("events.title")}
        description={t("events.subtitle")}
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <Alert variant="info" title={t("eventsDir.noticeTitle")}>
            {t("eventsDir.noticeBody")}
          </Alert>
        </Reveal>

        <div className="flex flex-col gap-4 border border-[var(--ed-rule)] bg-[var(--ed-surface)] p-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t("eventsDir.filterAria")}>
            {filterOptions.map((option) => (
              <Button
                key={option.id}
                variant={filter === option.id ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(option.id)}
                className="rounded-sm"
              >
                {option.label}
              </Button>
            ))}
          </div>

          <div className="relative w-full md:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ed-ink-muted)]"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label={t("eventsDir.searchAria")}
              placeholder={t("eventsDir.searchPlaceholder")}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="pl-9 rounded-sm"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<Megaphone className="h-5 w-5" />}
            title={t("eventsDir.emptyTitle")}
            description={t("eventsDir.emptyDesc")}
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setFilter("all");
                  setQuery("");
                }}
              >
                {t("eventsDir.showAll")}
              </Button>
            }
          />
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 70}>
                <article className="group flex h-full flex-col overflow-hidden border border-[var(--ed-rule)] bg-[var(--ed-surface)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="aspect-[2/1] overflow-hidden">
                    <EventEditorialThumb category={item.category} />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C1515] dark:text-[#F07A7A]">
                        {item.category}
                      </span>
                      <Badge variant="gold" className="text-[10px]">
                        {t("eventsDir.demoContentBadge")}
                      </Badge>
                    </div>
                    <h2 className="mt-2 font-editorial-serif text-xl font-semibold text-[var(--ed-ink)] leading-snug">
                      {item.title}
                    </h2>
                    <div className="mt-2.5 space-y-1 text-xs text-[var(--ed-ink-muted)]">
                      <p className="flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                        <span>{item.dateLabel}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span>{item.locationLabel}</span>
                      </p>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ed-ink-muted)]">
                      {item.summary}
                    </p>
                    <p className="mt-4 border-t border-[var(--ed-rule)] pt-3 text-[11px] font-semibold text-[#8C1515] dark:text-[#E0B45B]">
                      {item.departmentLabel}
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
