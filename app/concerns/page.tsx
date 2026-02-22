import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageIntro } from "@/components/sections/page-intro";
import { concerns } from "@/lib/data/concerns";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Treatment Areas & Concerns",
  description:
    "Explore concern-focused med spa treatment pathways for acne scarring, fine lines, uneven tone, skin laxity, and more.",
  path: "/concerns"
});

export default function ConcernsIndexPage() {
  return (
    <>
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Concerns", path: "/concerns" }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Concerns", href: "/concerns" }]} />

        <PageIntro
          eyebrow="Treatment Focus"
          title="Skin & Aesthetic Concerns We Treat"
          description="Find treatment pathways based on your top concern, then book a consultation for personalized recommendations."
        />

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {concerns.map((concern) => (
            <article key={concern.slug} className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
              <h2 className="font-serif text-3xl text-charcoal">{concern.title}</h2>
              <p className="mt-3 text-sm text-stone">{concern.summary}</p>
              <Link href={`/concerns/${concern.slug}`} className="mt-5 inline-flex text-sm font-semibold text-teal hover:text-charcoal">
                Explore Concern
              </Link>
            </article>
          ))}
        </section>
      </div>
    </>
  );
}
