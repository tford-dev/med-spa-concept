import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BookButton } from "@/components/ui/book-button";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema, serviceSchema, breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { getServiceBySlug, services } from "@/lib/data/services";
import { locations } from "@/lib/data/locations";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return buildMetadata({
      title: "Service Not Found",
      description: "The requested service page could not be found.",
      path: "/services"
    });
  }

  return buildMetadata({
    title: `${service.name} in Hampton Roads, VA`,
    description: `${service.description} Book a consultation with TF Aesthetics & Med Spa to discuss candidacy and personalized treatment planning.`,
    path: `/services/${service.slug}`,
    image: service.heroImage,
    keywords: [
      `${service.shortName} Hampton Roads`,
      `${service.shortName} Virginia Beach`,
      `${service.shortName} Norfolk`,
      "consultation required"
    ]
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = service.relatedServices
    .map((relatedSlug) => getServiceBySlug(relatedSlug))
    .filter((related): related is NonNullable<typeof related> => Boolean(related));

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqSchema(service.faq)} />
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.shortName, path: `/services/${service.slug}` }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.shortName, href: `/services/${service.slug}` }
          ]}
        />

        <section className="grid gap-8 rounded-[2rem] border border-champagne bg-white p-6 shadow-card md:p-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative h-80 overflow-hidden rounded-3xl md:h-[30rem]">
            <Image
              src={service.heroImage}
              alt={`${service.name} treatment at TF Aesthetics & Med Spa`}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-teal">{service.category}</p>
            <h1 className="mt-3 font-serif text-5xl text-charcoal">{service.name}</h1>
            <p className="mt-5 text-sm leading-relaxed text-stone md:text-base">{service.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <BookButton label="Book Consultation" service={service.name} />
              <Link
                href="/contact"
                className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal hover:bg-charcoal hover:text-white"
              >
                Start with a Consultation
              </Link>
              <Link href="/membership" className="rounded-full border border-champagne px-6 py-3 text-sm font-semibold text-charcoal hover:bg-ivory">
                See Membership Options
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">Benefits</h2>
            <ul className="mt-4 space-y-3 text-sm text-stone">
              {service.benefits.map((benefit) => (
                <li key={benefit}>• {benefit}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">Who It&apos;s For</h2>
            <ul className="mt-4 space-y-3 text-sm text-stone">
              {service.idealFor.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">What to Expect</h2>
            <ol className="mt-4 space-y-3 text-sm text-stone">
              {service.whatToExpect.map((step) => (
                <li key={step}>• {step}</li>
              ))}
            </ol>
          </article>
          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">Downtime & Results Timeline</h2>
            <p className="mt-4 text-sm text-stone">
              <span className="font-semibold text-charcoal">Downtime:</span> {service.downtime}
            </p>
            <p className="mt-3 text-sm text-stone">
              <span className="font-semibold text-charcoal">Timeline:</span> {service.resultsTimeline}
            </p>
            <p className="mt-5 text-xs text-stone">
              Disclaimer: Treatment outcomes vary by individual. Consultation and candidacy review are required.
            </p>
          </article>
        </section>

        <section className="space-y-6 rounded-3xl border border-champagne bg-white p-6 shadow-card">
          <h2 className="font-serif text-3xl text-charcoal">Service FAQ</h2>
          <FaqAccordion items={service.faq} />
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">Related Treatments</h2>
            <ul className="mt-4 grid gap-3 text-sm">
              {relatedServices.map((relatedService) => (
                <li key={relatedService.slug}>
                  <Link href={`/services/${relatedService.slug}`} className="font-semibold text-teal hover:text-charcoal">
                    {relatedService.name}
                  </Link>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">Available Across Hampton Roads</h2>
            <ul className="mt-4 grid gap-3 text-sm">
              {locations.map((location) => (
                <li key={location.slug}>
                  <Link href={`/locations/${location.slug}`} className="font-semibold text-teal hover:text-charcoal">
                    {service.shortName} in {location.city}, VA
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className="rounded-3xl border border-champagne bg-gradient-to-r from-ivory to-white p-8 shadow-card">
          <h2 className="font-serif text-4xl text-charcoal">Ready to Get Started?</h2>
          <p className="mt-3 max-w-3xl text-sm text-stone">
            Every treatment begins with a personalized consultation. We review candidacy, timeline, and expected outcomes before treatment.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <BookButton label="Book Consultation" service={service.name} />
            <Link href="/contact" className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal hover:bg-charcoal hover:text-white">
              Get Pricing / Request Custom Plan
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
