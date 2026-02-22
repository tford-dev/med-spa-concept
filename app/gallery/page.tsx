import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageIntro } from "@/components/sections/page-intro";
import { GalleryLightbox } from "@/components/ui/gallery-lightbox";
import { galleryItems } from "@/lib/data/gallery";
import { BookButton } from "@/components/ui/book-button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Before & After Gallery | TF Aesthetics & Med Spa",
  description:
    "View before and after treatment previews for injectables, skin rejuvenation, and laser services at TF Aesthetics & Med Spa.",
  path: "/gallery"
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Before & After Gallery", path: "/gallery" }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Before & After Gallery", href: "/gallery" }
          ]}
        />

        <PageIntro
          eyebrow="Results"
          title="Before & After Gallery"
          description="Review treatment outcomes by category. Images are for educational purposes; individual results vary and consultation is required to determine candidacy."
        />

        <GalleryLightbox items={galleryItems} />

        <section className="rounded-3xl border border-champagne bg-white p-7 shadow-card">
          <h2 className="font-serif text-3xl text-charcoal">Ready to Discuss Your Goals?</h2>
          <p className="mt-3 text-sm text-stone">
            We will review your concerns, timeline, and treatment options during a personalized consultation.
          </p>
          <div className="mt-5">
            <BookButton />
          </div>
        </section>
      </div>
    </>
  );
}
