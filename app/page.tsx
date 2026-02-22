import { HeroSection } from "@/components/sections/hero";
import { TrustBadges } from "@/components/ui/trust-badges";
import { FeaturedTreatmentsSection } from "@/components/sections/featured-treatments";
import { BeforeAfterPreviewSection } from "@/components/sections/before-after-preview";
import { WhyChooseSection } from "@/components/sections/why-choose";
import { MembershipPromoSection } from "@/components/sections/membership-promo";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FaqSection } from "@/components/sections/faq-section";
import { LocationTeaserSection } from "@/components/sections/location-teaser";
import { FinalCtaBanner } from "@/components/sections/final-cta-banner";
import { ExitIntentBanner } from "@/components/sections/exit-intent-banner";
import { homeFaq, trustBadges } from "@/lib/data/home";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema, reviewSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Luxury Med Spa in Hampton Roads, VA",
  description:
    "Book a consultation at TF Aesthetics & Med Spa for injectables, skin rejuvenation, laser treatments, and monthly membership options in Hampton Roads.",
  path: "/",
  keywords: [
    "med spa Hampton Roads",
    "Virginia Beach med spa",
    "Botox near me",
    "lip filler Hampton Roads",
    "luxury aesthetics clinic"
  ]
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaq)} />
      <JsonLd data={reviewSchema()} />

      <div className="section-shell mt-8 space-y-20">
        <HeroSection />

        <section aria-label="Trust indicators">
          <TrustBadges items={trustBadges} />
        </section>

        <FeaturedTreatmentsSection />

        <BeforeAfterPreviewSection />

        <WhyChooseSection />

        <MembershipPromoSection />

        <TestimonialsSection />

        <FaqSection
          title="Common Questions About Med Spa Treatments"
          description="Safety, candidacy, downtime, pricing, and timing are all discussed during consultation."
          items={homeFaq}
        />

        <LocationTeaserSection />

        <ExitIntentBanner />

        <FinalCtaBanner />
      </div>
    </>
  );
}
