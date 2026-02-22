import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { BookButton } from "@/components/ui/book-button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { getLocationBySlug, locations } from "@/lib/data/locations";
import { getServiceBySlug } from "@/lib/data/services";
import { siteConfig } from "@/lib/site";

interface LocationPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    return buildMetadata({
      title: "Location Not Found",
      description: "The requested location page could not be found.",
      path: "/locations"
    });
  }

  return buildMetadata({
    title: `Med Spa in ${location.city}, VA`,
    description: `${location.intro} Book a consultation with TF Aesthetics & Med Spa for personalized treatment planning in ${location.city}.`,
    path: `/locations/${location.slug}`,
    keywords: [
      `med spa ${location.city}`,
      `${location.city} botox`,
      `${location.city} lip filler`,
      `${location.city} microneedling`
    ]
  });
}

export default async function LocationDetailPage({ params }: LocationPageProps) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  const featuredServices = location.featuredServiceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  return (
    <>
      <JsonLd data={faqSchema(location.faq)} />
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
            { name: location.city, path: `/locations/${location.slug}` }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            { label: location.city, href: `/locations/${location.slug}` }
          ]}
        />

        <section className="rounded-[2rem] border border-champagne bg-white p-8 shadow-card md:p-10">
          <p className="text-xs uppercase tracking-[0.24em] text-teal">{location.countyLabel}</p>
          <h1 className="mt-3 max-w-4xl font-serif text-5xl text-charcoal">{location.headline}</h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone md:text-base">{location.intro}</p>
          <p className="mt-4 text-sm text-stone">{location.neighborhoodNotes}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <BookButton label="Book Consultation" />
            <a
              href={siteConfig.phoneLink}
              className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal"
            >
              Call Now ({siteConfig.phone})
            </a>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">Why {location.city} Clients Choose TF Aesthetics</h2>
            <ul className="mt-4 space-y-3 text-sm text-stone">
              {location.whyClientsChooseUs.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">Contact for {location.city}</h2>
            <p className="mt-4 text-sm text-stone">Phone: {siteConfig.phone}</p>
            <p className="text-sm text-stone">Email: {siteConfig.email}</p>
            <p className="mt-3 text-sm text-stone">
              Serving Hampton Roads including Virginia Beach, Norfolk, Chesapeake, Suffolk, Portsmouth, and Williamsburg.
            </p>
          </article>
        </section>

        <section className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
          <h2 className="font-serif text-3xl text-charcoal">Featured Services in {location.city}</h2>
          <div className="mt-4 grid gap-3 text-sm md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="rounded-2xl border border-champagne bg-ivory px-4 py-3 font-semibold text-charcoal hover:text-teal"
              >
                {service.name}
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
          <h2 className="font-serif text-3xl text-charcoal">Local FAQ</h2>
          <div className="mt-5">
            <FaqAccordion items={location.faq} />
          </div>
        </section>

        <section className="rounded-3xl border border-champagne bg-gradient-to-r from-ivory to-white p-8 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Looking for a Med Spa in {location.city}?</h2>
          <p className="mt-3 text-sm text-stone">
            Book a consultation and our team will build a personalized treatment plan with clear next steps.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <BookButton label="Book Consultation" />
            <Link href="/services" className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal">
              View Treatments
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
