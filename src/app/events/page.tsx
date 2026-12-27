import type { Metadata } from "next";
import { EventsView } from "@/features/public/events-view";

export const metadata: Metadata = {
  title: "Events & Announcements",
  description:
    "Filterable fictional demo events, workshops, and platform notices sourced from shared typed mock data.",
};

export default function EventsPage() {
  return <EventsView />;
}
