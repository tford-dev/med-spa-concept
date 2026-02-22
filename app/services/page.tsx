import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { serviceCategories, getServicesByCategory } from "@/lib/data/services";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BookButton } from "@/components/ui/book-button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import Link from "next/link";

export const metadata: Metadata = buildMetadata({
  title: "Med Spa Services in Hampton Roads, VA",
  description:
    "Explore injectable, skin, laser, and wellness treatments at TF Aesthetics & Med Spa. Consultation required. Results vary by individual.",
  path: "/services",
  keywords: [
    "Botox Virginia Beach",
    "lip filler Norfolk",
    "microneedling Hampton Roads",
    "laser hair removal Chesapeake",
    "med spa services Hampton Roads"
  ]
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }]} />

        <section className="rounded-[2rem] border border-champagne bg-white p-8 shadow-card md:p-10">
          <p className="text-xs uppercase tracking-[0.24em] text-teal">Service Overview</p>
          <h1 className="mt-3 max-w-4xl font-serif text-5xl text-charcoal">Comprehensive Med Spa Treatments in Hampton Roads</h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone md:text-base">
            From wrinkle relaxers and filler refinement to advanced skin and laser treatments, each plan starts with a consultation and individualized recommendation.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <BookButton label="Book Consultation" />
            <Link
              href="/membership"
              className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal hover:bg-charcoal hover:text-white"
            >
              See Membership Options
            </Link>
          </div>
        </section>

        {serviceCategories.map((category) => {
          const categoryServices = getServicesByCategory(category);

          return (
            <section key={category} className="space-y-6">
              <SectionHeading
                eyebrow="Treatment Category"
                title={category}
                description={`Explore ${category.toLowerCase()} treatments customized for your goals and timeline.`}
              />
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {categoryServices.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
