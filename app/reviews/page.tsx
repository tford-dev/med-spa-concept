import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageIntro } from "@/components/sections/page-intro";
import { ReviewsGrid } from "@/components/sections/reviews-grid";
import { testimonials } from "@/lib/data/testimonials";
import { BookButton } from "@/components/ui/book-button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, reviewSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Client Reviews | TF Aesthetics & Med Spa",
  description:
    "Read client testimonials for injectables, skin treatments, laser services, and memberships at TF Aesthetics & Med Spa.",
  path: "/reviews"
});

export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={reviewSchema()} />
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Reviews", path: "/reviews" }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Reviews", href: "/reviews" }]} />

        <PageIntro
          eyebrow="Testimonials"
          title="Client Experiences"
          description="Feedback from clients across Hampton Roads who trust TF Aesthetics & Med Spa for consultation-led care and premium treatment experiences."
        />

        <section className="grid gap-6 md:grid-cols-3">
          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <p className="text-xs uppercase tracking-[0.2em] text-teal">Review Summary</p>
            <h2 className="mt-2 font-serif text-4xl text-charcoal">4.9 / 5</h2>
            <p className="mt-2 text-sm text-stone">Based on recent website testimonial feedback across service categories.</p>
          </article>
          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card md:col-span-2">
            <h2 className="font-serif text-3xl text-charcoal">What Clients Highlight Most</h2>
            <ul className="mt-3 grid gap-2 text-sm text-stone sm:grid-cols-2">
              <li>• Natural-looking injectable outcomes</li>
              <li>• Clear consultation and safety guidance</li>
              <li>• Premium but welcoming clinic environment</li>
              <li>• Membership value and scheduling convenience</li>
            </ul>
          </article>
        </section>

        <ReviewsGrid testimonials={testimonials} />

        <section className="rounded-3xl border border-champagne bg-gradient-to-r from-ivory to-white p-8 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Share Your Experience</h2>
          <p className="mt-3 text-sm text-stone">
            We value thoughtful feedback that helps future clients feel confident about their consultation.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="https://www.google.com"
              className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal"
            >
              Leave a Review
            </Link>
            <BookButton label="Book a Consultation" />
          </div>
        </section>
      </div>
    </>
  );
}
