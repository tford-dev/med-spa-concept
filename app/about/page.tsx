import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageIntro } from "@/components/sections/page-intro";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { processSteps } from "@/lib/data/team";
import { BookButton } from "@/components/ui/book-button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "About TF Aesthetics & Med Spa",
  description:
    "Learn about TF Aesthetics & Med Spa, our consultation-first process, mission, and values for luxury med spa care in Hampton Roads, Virginia.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]} />

        <PageIntro
          eyebrow="Our Story"
          title="Luxury Aesthetics Care, Rooted in Personalization"
          description="TF Aesthetics & Med Spa was created for clients who want elevated service, transparent recommendations, and treatment plans that respect both beauty goals and long-term skin health."
        />

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-champagne bg-white p-7 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">Mission</h2>
            <p className="mt-3 text-sm text-stone">
              Deliver sophisticated med spa care through consultation-first planning, modern treatment protocols, and client-centered guidance.
            </p>
          </article>
          <article className="rounded-3xl border border-champagne bg-white p-7 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">Values</h2>
            <ul className="mt-3 space-y-2 text-sm text-stone">
              <li>• Personalized recommendations over generic packages</li>
              <li>• Safety-focused treatment standards and education</li>
              <li>• Natural-looking outcomes with realistic expectation setting</li>
            </ul>
          </article>
        </section>

        <section className="rounded-3xl border border-champagne bg-white p-7 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Why Clients Choose TF Aesthetics</h2>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            Clients choose our clinic because every recommendation is tailored. We emphasize candidacy review, thoughtful pacing, and maintenance strategies that help results stay polished over time.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            Whether your goal is subtle injectable refinement, clearer skin, or a full anti-aging plan, your treatment roadmap is built around comfort, schedule, and long-term confidence.
          </p>
        </section>

        <ProcessTimeline steps={processSteps} />

        <section className="rounded-3xl border border-champagne bg-gradient-to-r from-ivory to-white p-8 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Start with a Consultation</h2>
          <p className="mt-3 max-w-2xl text-sm text-stone">
            Meet our team, review your goals, and build a treatment strategy designed specifically for you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <BookButton />
            <Link href="/team" className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal">
              Meet the Team
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
