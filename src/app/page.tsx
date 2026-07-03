import { ContactSection } from "@/components/contact/contact-section";
import { EventsSection } from "@/components/events/events-section";
import { GallerySection } from "@/components/gallery/gallery-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { pastEvents, upcomingEvents } from "@/data/events";
import { landingMosaicImages } from "@/data/gallery";

export default function Home() {
  return (
    <>
      <Hero />
      <EventsSection upcomingEvents={upcomingEvents} pastEvents={pastEvents} />
      <GallerySection images={landingMosaicImages} />
      <ContactSection />
      <Footer />
    </>
  );
}
