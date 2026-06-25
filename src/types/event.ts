export type EventStatus = "upcoming" | "past";

export type ClubEvent = {
  id: string;
  title: string;
  slug: string;
  status: EventStatus;
  isFeatured: boolean;
  bannerImage: string;
  dateTime: {
    start: string;
    end: string;
    timeLabel: string;
  };
  location: {
    venue: string;
    address: string;
    city: string;
    coordinates?: { lat: number; lng: number };
  };
  shortDescription: string;
  sideAttractions: string[];
  hypeText?: string;
  organizerId: string;
  createdAt: string;
};
