import type { Metadata } from "next";
import { EventsListPage } from "@/components/events/events-list-page";
import { upcomingEvents } from "@/data/events";

export const metadata: Metadata = {
  title: "Upcoming Events | SunCity Mingles 22 Club",
  description:
    "Browse all upcoming events at SunCity Mingles 22 Club - tournaments, gatherings, and brotherhood experiences.",
};

export default function UpcomingEventsPage() {
  return (
    <EventsListPage
      title="Upcoming Events"
      subtitle="What's Next"
      description="Discover every upcoming gathering, tournament, and club experience on the calendar."
      events={upcomingEvents}
      emptyVariant="upcoming"
    />
  );
}
