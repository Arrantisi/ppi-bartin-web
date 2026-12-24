import { ContactSection } from "@/components/sections/contact-section";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { FinanceSection } from "@/components/sections/finance-section";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { KabinetSection } from "@/components/sections/kabinet-section";
import { Navbar } from "@/components/sections/navbar";
import { NewsEventsSection } from "@/components/sections/news-events-section";
import { StorySection } from "@/components/sections/story-section";

export const revalidate = 60;

export default function PublicHomePage() {
  return (
    <div className="bg-bg">
      <Navbar />
      <Hero />
      <StorySection />
      <FeaturesSection />
      <NewsEventsSection />
      <FinanceSection />
      <KabinetSection />
      <FaqSection />
      <ContactSection />
      <CtaSection />

      <Footer />
    </div>
  );
}
