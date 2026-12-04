import { HeaderData } from "@/types/template.type";

import Header from "@/components/common/Header";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SportsSection from "@/components/sections/SportsSection";
import OurTeamSection from "@/components/sections/OurTeamsSection";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/common/Footer";

export default function Home() {
  return <>
    <Header data={HeaderData} />

      <HeroSection />
    <main className="flex flex-col gap-4 px-4 py-2 md:gap-6 md:py-3">

      <AboutSection />

      <SportsSection />

      <OurTeamSection />

      <GallerySection />

      <TestimonialsSection />

      <ContactSection />

    </main>

    <Footer />
  </>;
}
