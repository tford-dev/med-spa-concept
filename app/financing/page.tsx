import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageIntro } from "@/components/sections/page-intro";
import { BookButton } from "@/components/ui/book-button";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Financing & Payment Options",
  description:
    "Learn about flexible payment options, package planning, and consultation-first treatment pricing at TF Aesthetics & Med Spa.",
  path: "/financing"
});

const financingFaq = [
  {
    question: "Do I need a consultation before discussing pricing?",
    answer:
      "Yes. Consultation helps us recommend appropriate services and provide accurate pricing guidance."
  },
  {
    question: "Do you require deposits?",
    answer:
      "Deposit requirements can vary by treatment type and appointment length. Your provider will review details in advance."
  },
  {
    question: "Can I combine financing with package pricing?",
    answer:
      "In many cases, yes. We can review available options based on your selected treatment plan."
  },
  {
    question: "Are payment breakdowns fixed?",
    answer:
      "No. Monthly examples are sample estimates and can vary by provider terms, service mix, and approval outcomes."
  }
];

const sampleBreakdown = [
  {
    service: "Injectables Treatment Plan",
    total: "$900 sample",
    monthly: "$150/mo sample",
    term: "6 months sample"
  },
  {
    service: "Microneedling Series",
    total: "$1,200 sample",
    monthly: "$200/mo sample",
    term: "6 months sample"
  },
  {
    service: "Laser Hair Removal Package",
    total: "$1,800 sample",
    monthly: "$150/mo sample",
    term: "12 months sample"
  }
];

export default function FinancingPage() {
  return (
    <>
      <JsonLd data={faqSchema(financingFaq)} />
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Financing", path: "/financing" }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Financing", href: "/financing" }]} />

        <PageIntro
          eyebrow="Payment Options"
          title="Financing & Payment Planning"
          description="We provide clear pricing guidance and flexible payment pathways so you can move forward with confidence after consultation."
        />

        <section className="grid gap-6 md:grid-cols-3">
          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card md:col-span-2">
            <h2 className="font-serif text-3xl text-charcoal">Consultation Before Treatment Planning</h2>
            <p className="mt-3 text-sm text-stone">
              Every treatment starts with consultation to determine candidacy, priorities, and phased recommendations. This ensures pricing conversations are aligned with the right plan for your goals.
            </p>
          </article>
          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">What We Offer</h2>
            <ul className="mt-3 space-y-2 text-sm text-stone">
              <li>• Flexible payment options</li>
              <li>• Package planning support</li>
              <li>• Membership-based maintenance value</li>
            </ul>
          </article>
        </section>

        <section className="rounded-3xl border border-champagne bg-white p-7 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Sample Monthly Payment Examples</h2>
          <p className="mt-2 text-xs text-stone">Illustrative samples only. Actual terms vary by provider and plan.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-champagne text-charcoal">
                  <th className="py-3 pr-4">Service Plan</th>
                  <th className="py-3 pr-4">Sample Total</th>
                  <th className="py-3 pr-4">Sample Monthly</th>
                  <th className="py-3">Sample Term</th>
                </tr>
              </thead>
              <tbody>
                {sampleBreakdown.map((item) => (
                  <tr key={item.service} className="border-b border-champagne/70">
                    <td className="py-3 pr-4 text-charcoal">{item.service}</td>
                    <td className="py-3 pr-4 text-stone">{item.total}</td>
                    <td className="py-3 pr-4 text-stone">{item.monthly}</td>
                    <td className="py-3 text-stone">{item.term}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-3xl border border-champagne bg-white p-7 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Financing FAQ</h2>
          <div className="mt-6">
            <FaqAccordion items={financingFaq} />
          </div>
        </section>

        <section className="rounded-3xl border border-champagne bg-gradient-to-r from-ivory to-white p-8 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Discuss Pricing with a Personalized Plan</h2>
          <p className="mt-3 text-sm text-stone">
            Start with consultation so we can outline treatment options, timing, and financial pathways that match your goals.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <BookButton label="Book Consultation" />
            <Link href="/membership" className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal">
              See Membership Options
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
