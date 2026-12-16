import { Hero } from "@/components/wedding/Hero";
import { Navigation } from "@/components/wedding/Navigation";
import { Story } from "@/components/wedding/Story";
import { TheCouple } from "@/components/wedding/TheCouple";
import { Countdown } from "@/components/wedding/Countdown";
import { Gallery } from "@/components/wedding/Gallery";
import { Events } from "@/components/wedding/Events";
import { Venue } from "@/components/wedding/Venue";
import { FinalInvitation } from "@/components/wedding/FinalInvitation";
import { Footer } from "@/components/wedding/Footer";

export default function InvitationPage() {
  return (
    <main>
      {/* <Navigation /> */}
      <Hero />
      <Story />
      <TheCouple />
      <Countdown />
      <Gallery />
      <Events />
      <Venue />
      <FinalInvitation />
      <Footer />
    </main>
  );
}
