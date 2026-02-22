import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageIntro } from "@/components/sections/page-intro";
import { MembershipPricing } from "@/components/ui/membership-pricing";
import { membershipPlans, membershipFaq } from "@/lib/data/membership";
import { testimonials } from "@/lib/data/testimonials";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { ConsultationForm } from "@/components/forms/consultation-form";
import { BookButton } from "@/components/ui/book-button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "TF Glow Membership | Monthly Aesthetic Membership",
  description:
    "Explore TF Glow Membership tiers with sample pricing, treatment credits, member perks, and personalized maintenance plans.",
  path: "/membership"
});

const comparisonRows = [
  {
    metric: "Monthly Skin Treatment",
    oneOff: "$220 average",
    membership: "Included with monthly credit"
  },
  {
    metric: "Injectable Touch-Up Savings",
    oneOff: "Standard pricing",
    membership: "Member discount tiers"
  },
  {
    metric: "Priority Booking",
    oneOff: "Standard queue",
    membership: "Preferred booking access"
  },
  {
    metric: "Annual Consultation Strategy",
    oneOff: "Booked separately",
    membership: "Included in higher tiers"
  }
];

export default function MembershipPage() {
  const memberTestimonials = testimonials.filter((item) => item.category === "Membership");

  return (
    <>
      <JsonLd data={faqSchema(membershipFaq)} />
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Membership", path: "/membership" }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Membership", href: "/membership" }]} />

        <PageIntro
          eyebrow="Monthly Membership"
          title="TF Glow Membership"
          description="A premium maintenance membership designed for clients who want consistent results, preferred pricing, and a long-term treatment strategy."
        />

        <section className="grid gap-8 rounded-3xl border border-champagne bg-white p-6 shadow-card md:p-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div>
            <h2 className="font-serif text-4xl text-charcoal">Membership Designed for Real Maintenance</h2>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              TF Glow Membership helps you stay consistent with monthly treatment value, member-only pricing, and predictable progress reviews.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-stone">
              <li>• Priority booking and scheduling flexibility</li>
              <li>• Monthly treatment credits with tiered benefits</li>
              <li>• Discounted add-ons and personalized annual planning</li>
              <li>• Ideal for anti-aging plans, acne journeys, and bridal prep timelines</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <BookButton label="Start with a Consultation" service="TF Glow Membership" />
              <Link href="/contact" className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal">
                Request Custom Plan
              </Link>
            </div>
          </div>
          <div className="relative h-80 overflow-hidden rounded-3xl md:h-[26rem]">
            <Image
              src="/images/sections/membership-lounge.jpg"
              alt="Client in luxury med spa consultation setting"
              fill
              className="object-cover"
            />
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="font-serif text-4xl text-charcoal">Membership Tiers (Sample Pricing)</h2>
          <p className="text-sm text-stone">
            Example package pricing shown below: Glow Essential ($199/mo), Glow Plus ($349/mo), and Luxe Glow ($499/mo).
          </p>
          <MembershipPricing plans={membershipPlans} ctaHref="/contact" />
          <p className="text-xs text-stone">
            Sample pricing shown for demonstration. Final recommendations and pricing are reviewed during consultation.
          </p>
        </section>

        <section className="rounded-3xl border border-champagne bg-white p-7 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">One-Off Visits vs Membership Value</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-champagne text-charcoal">
                  <th className="py-3 pr-4">Comparison</th>
                  <th className="py-3 pr-4">One-Off Pricing</th>
                  <th className="py-3">Membership Advantage</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.metric} className="border-b border-champagne/70">
                    <td className="py-3 pr-4 text-charcoal">{row.metric}</td>
                    <td className="py-3 pr-4 text-stone">{row.oneOff}</td>
                    <td className="py-3 text-stone">{row.membership}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-3xl border border-champagne bg-white p-7 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Who Membership Is For</h2>
          <ul className="mt-4 grid gap-3 text-sm text-stone md:grid-cols-2">
            <li>• Clients focused on monthly skin maintenance</li>
            <li>• Anti-aging treatment plans that need consistency</li>
            <li>• Acne clients working through a staged protocol</li>
            <li>• Bridal and event clients with treatment timelines</li>
          </ul>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          {memberTestimonials.map((testimonial) => (
            <TestimonialCard key={`${testimonial.name}-${testimonial.service}`} testimonial={testimonial} />
          ))}
        </section>

        <section className="rounded-3xl border border-champagne bg-white p-7 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Membership FAQ</h2>
          <div className="mt-6">
            <FaqAccordion items={membershipFaq} />
          </div>
        </section>

        <section className="rounded-3xl border border-champagne bg-gradient-to-r from-ivory to-white p-8 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Apply for Membership</h2>
          <p className="mt-3 text-sm text-stone">
            Tell us your goals and we will recommend the right tier after your consultation.
          </p>
          <ConsultationForm
            className="mt-6"
            title="Membership Signup Request"
            description="No payment is taken online in this demo. Our team will contact you to confirm fit and next steps."
            defaultService="TF Glow Membership"
            submitLabel="Request Membership Consultation"
          />
        </section>

        <section className="rounded-3xl border border-champagne bg-white p-7 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Why Membership Models Work for Modern Clinics</h2>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            Memberships support consistent care cycles, clearer long-term planning, and stronger treatment adherence. Clients get better structure, and clinics can deliver more intentional, proactive care instead of reactive one-off visits.
          </p>
        </section>
      </div>
    </>
  );
}
