"use client";

import * as React from "react";
import { CalendarDays, MapPin, Megaphone, Search } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { DEMO_EVENTS_AND_NOTICES } from "@/data/public-demo-data";
import { useLocale } from "@/i18n/use-locale";
import type { PublicEventCategory } from "@/types";

type EventFilter = "all" | PublicEventCategory;

const FILTER_OPTIONS: ReadonlyArray<{ id: EventFilter; label: string }> = [
  { id: "all", label: "All" },
  { id: "event", label: "Events" },
  { id: "workshop", label: "Workshops" },
  { id: "announcement", label: "Announcements" },
  { id: "notice", label: "Notices" },
];

export function EventsView() {
  const { t } = useLocale();
  const [filter, setFilter] = React.useState<EventFilter>("all");
  const [query, setQuery] = React.useState("");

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
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Demo Feed · Fictional Content"
        title={t("events.title")}
        description={t("events.subtitle")}
      />

      <Alert variant="info" title="Sample Content Only">
        All events, workshops, and announcements below are fictional placeholders sourced
        from shared typed mock data (<code>src/data/public-demo-data.ts</code>). Official
        academic calendar entries will be connected in Phase 2.
      </Alert>

      <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter events by category">
          {FILTER_OPTIONS.map((option) => (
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

        <div className="relative w-full md:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search demo events and announcements"
            placeholder="Search events or notices..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Megaphone className="h-5 w-5" />}
          title="No matching demo items"
          description="Try another category filter or clear your search term."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setFilter("all");
                setQuery("");
              }}
            >
              Show All Items
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="teal" className="capitalize">
                    {item.category}
                  </Badge>
                  <Badge variant="gold" className="text-[10px]">
                    DEMO CONTENT
                  </Badge>
                </div>
                <CardTitle className="mt-2 leading-snug">{item.title}</CardTitle>
                <CardDescription className="space-y-1 pt-1 text-xs">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {item.dateLabel}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.locationLabel}
                  </span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.summary}
                </p>
                <p className="text-[11px] font-medium text-secondary">
                  {item.departmentLabel}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
