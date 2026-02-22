import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageIntro } from "@/components/sections/page-intro";
import { teamMembers } from "@/lib/data/team";
import { BookButton } from "@/components/ui/book-button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Meet the Team | TF Aesthetics & Med Spa",
  description:
    "Meet the providers at TF Aesthetics & Med Spa offering injectables, skin treatments, and laser services across Hampton Roads.",
  path: "/team"
});

export default function TeamPage() {
  return (
    <>
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Team", path: "/team" }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Team", href: "/team" }]} />

        <PageIntro
          eyebrow="Our Providers"
          title="Meet the Team Behind TF Aesthetics & Med Spa"
          description="Our providers combine technical precision with a high-touch client experience. Each plan is personalized to your goals, comfort level, and treatment timeline."
        />

        <section className="grid gap-6 md:grid-cols-2">
          {teamMembers.map((member) => (
            <article key={member.name} className="overflow-hidden rounded-3xl border border-champagne bg-white shadow-card">
              <div className="relative h-72">
                <Image src={member.image} alt={`${member.name} headshot`} fill className="object-cover" />
              </div>
              <div className="space-y-3 p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-teal">{member.role}</p>
                <h2 className="font-serif text-3xl text-charcoal">{member.name}</h2>
                <p className="text-sm leading-relaxed text-stone">{member.bio}</p>
                <ul className="space-y-2 text-sm text-stone">
                  {member.specialties.map((specialty) => (
                    <li key={specialty}>• {specialty}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-champagne bg-gradient-to-r from-ivory to-white p-8 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Consultation-First, Always</h2>
          <p className="mt-3 max-w-3xl text-sm text-stone">
            We prioritize candidacy review, clear communication, and outcome-focused planning. No overpromising, no rushed decisions.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <BookButton label="Book a Consultation" />
            <Link href="/services" className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal">
              View Treatments
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
