import type { Metadata } from "next";
import { EventsListPage } from "@/components/events/events-list-page";
import { pastEvents } from "@/data/events";

export const metadata: Metadata = {
  title: "Past Events | SunCity Mingles 22 Club",
  description:
    "Relive past events from SunCity Mingles 22 Club - moments of brotherhood, sport, and celebration.",
};

export default function PastEventsPage() {
  return (
    <EventsListPage
      title="Past Events"
      subtitle="Our History"
      description="A look back at the gatherings and milestones that shaped our club's story."
      events={pastEvents}
      emptyVariant="past"
    />
  );
}
