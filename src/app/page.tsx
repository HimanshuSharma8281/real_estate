import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { FeaturedProperties } from "@/components/sections/FeaturedProperties";
import { PropertyShowcase } from "@/components/sections/PropertyShowcase";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { Voices } from "@/components/sections/Voices";
import { AgentSection } from "@/components/sections/AgentSection";
import { Locations } from "@/components/sections/Locations";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-dark overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeaturedProperties />
      <PropertyShowcase />
      <WhyChooseUs />
      <Testimonials />
      <Voices />
      <AgentSection />
      <Locations />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
