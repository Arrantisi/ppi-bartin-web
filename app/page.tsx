import { ContactSection } from "@/components/sections/contact-section";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { FinanceSection } from "@/components/sections/finance-section";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Navbar } from "@/components/sections/navbar";
import { NewsEventsSection } from "@/components/sections/news-events-section";
import { StorySection } from "@/components/sections/story-section";

export const revalidate = 60;

export default function PublicHomePage() {
  return (
    <div className="bg-bg">
      <Navbar />

      <div className="mx-auto w-full max-w-5xl border-x border-border">
        <Hero />
        <StorySection />
        <FeaturesSection />
        <NewsEventsSection />
        <FinanceSection />
        <FaqSection />
        <ContactSection />
        <CtaSection />
      </div>

      <Footer />
    </div>
  );
}
