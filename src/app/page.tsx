import { ContactSection } from "@/components/contact/contact-section";
import { EventsSection } from "@/components/events/events-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { pastEvents, upcomingEvents } from "@/data/events";

export default function Home() {
  return (
    <>
      <Hero />
      <EventsSection upcomingEvents={upcomingEvents} pastEvents={pastEvents} />
      <ContactSection />
      <Footer />
    </>
  );
}
