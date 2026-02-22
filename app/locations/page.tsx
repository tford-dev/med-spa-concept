import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageIntro } from "@/components/sections/page-intro";
import { locations } from "@/lib/data/locations";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Locations | Hampton Roads Med Spa Service Areas",
  description:
    "Explore TF Aesthetics & Med Spa location pages for Virginia Beach, Norfolk, Chesapeake, Suffolk, Portsmouth, and Williamsburg.",
  path: "/locations"
});

export default function LocationsIndexPage() {
  return (
    <>
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Locations", href: "/locations" }]} />

        <PageIntro
          eyebrow="Service Areas"
          title="Med Spa Locations Across Hampton Roads, Virginia"
          description="We serve clients from Virginia Beach, Norfolk, Chesapeake, Suffolk, Portsmouth, and Williamsburg with consultation-first med spa care."
        />

        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {locations.map((location) => (
            <article key={location.slug} className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
              <p className="text-xs uppercase tracking-[0.2em] text-teal">{location.countyLabel}</p>
              <h2 className="mt-2 font-serif text-3xl text-charcoal">{location.city}</h2>
              <p className="mt-3 text-sm text-stone">{location.intro}</p>
              <Link href={`/locations/${location.slug}`} className="mt-5 inline-flex text-sm font-semibold text-teal hover:text-charcoal">
                View {location.city} Page
              </Link>
            </article>
          ))}
        </section>
      </div>
    </>
  );
}
