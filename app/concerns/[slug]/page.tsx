import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { concerns, getConcernBySlug } from "@/lib/data/concerns";
import { getServiceBySlug } from "@/lib/data/services";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { BookButton } from "@/components/ui/book-button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

interface ConcernPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return concerns.map((concern) => ({ slug: concern.slug }));
}

export async function generateMetadata({ params }: ConcernPageProps): Promise<Metadata> {
  const { slug } = await params;
  const concern = getConcernBySlug(slug);

  if (!concern) {
    return buildMetadata({
      title: "Concern Not Found",
      description: "The requested concern page could not be found.",
      path: "/concerns"
    });
  }

  return buildMetadata({
    title: `${concern.title} | Hampton Roads`,
    description: concern.summary,
    path: `/concerns/${concern.slug}`,
    image: concern.heroImage,
    keywords: [concern.title, "med spa concerns", "Hampton Roads aesthetics"]
  });
}

export default async function ConcernDetailPage({ params }: ConcernPageProps) {
  const { slug } = await params;
  const concern = getConcernBySlug(slug);

  if (!concern) {
    notFound();
  }

  const recommendedServices = concern.recommendedServiceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  return (
    <>
      <JsonLd data={faqSchema(concern.faq)} />
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Concerns", path: "/concerns" },
            { name: concern.title, path: `/concerns/${concern.slug}` }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Concerns", href: "/concerns" },
            { label: concern.title, href: `/concerns/${concern.slug}` }
          ]}
        />

        <section className="grid gap-8 rounded-[2rem] border border-champagne bg-white p-6 shadow-card md:p-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative h-80 overflow-hidden rounded-3xl md:h-[30rem]">
            <Image src={concern.heroImage} alt={`${concern.title} treatment planning`} fill className="object-cover" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-teal">Treatment Concern</p>
            <h1 className="mt-3 font-serif text-5xl text-charcoal">{concern.title}</h1>
            <p className="mt-4 text-sm leading-relaxed text-stone">{concern.about}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <BookButton label="Book Consultation" />
              <Link href="/services" className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal">
                View Treatments
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">Common Signs</h2>
            <ul className="mt-4 space-y-2 text-sm text-stone">
              {concern.signs.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
            <h2 className="font-serif text-3xl text-charcoal">Our Treatment Approach</h2>
            <ul className="mt-4 space-y-2 text-sm text-stone">
              {concern.treatmentApproach.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
          <h2 className="font-serif text-3xl text-charcoal">Recommended Services</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {recommendedServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="rounded-2xl border border-champagne bg-ivory px-4 py-3 text-sm font-semibold text-charcoal hover:text-teal"
              >
                {service.name}
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
          <h2 className="font-serif text-3xl text-charcoal">FAQ</h2>
          <div className="mt-6">
            <FaqAccordion items={concern.faq} />
          </div>
        </section>
      </div>
    </>
  );
}
