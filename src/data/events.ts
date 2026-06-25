import type { ClubEvent } from "@/types/event";

export const upcomingEvents: ClubEvent[] = [
  {
    id: "evt_20260628_suncity",
    title: "Suncity Mingles 22 Mini World Cup",
    slug: "suncity-mingles-22-mini-world-cup",
    status: "upcoming",
    isFeatured: true,
    bannerImage: "/image.jpeg",
    dateTime: {
      start: "2026-06-28T15:00:00Z",
      end: "2026-06-28T21:00:00Z",
      timeLabel: "3:00 PM Prompt",
    },
    location: {
      venue: "Blooms Academy Sports Pitch",
      address: "Main Street, Suncity Estate",
      city: "Lokogoma",
      coordinates: { lat: 8.9876, lng: 7.4321 },
    },
    shortDescription:
      "Suncity Mingles 22 Monkey Post Football tournament with BBQ, music, and board games.",
    sideAttractions: [
      "BBQ",
      "Drinks",
      "Board Games",
      "Good Vibes",
      "Great Music",
    ],
    hypeText:
      "Tell a friend to tell a friend... Come see the proper Haaland, the proper Messi, and the original Ronaldo live & direct. Legover go choke, scissors kick on check, flying headers to vibe with!",
    organizerId: "org_mingles_team",
    createdAt: "2026-06-25T21:00:00Z",
  },
];

export const pastEvents: ClubEvent[] = [];

export const allEvents: ClubEvent[] = [...upcomingEvents, ...pastEvents];

export function getEventBySlug(slug: string): ClubEvent | undefined {
  return allEvents.find((event) => event.slug === slug);
}

export function getAllEventSlugs(): string[] {
  return allEvents.map((event) => event.slug);
}
