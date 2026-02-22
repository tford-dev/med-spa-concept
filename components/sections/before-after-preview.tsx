import { SectionHeading } from "@/components/ui/section-heading";
import { GalleryLightbox } from "@/components/ui/gallery-lightbox";
import { galleryItems } from "@/lib/data/gallery";

export function BeforeAfterPreviewSection() {
  return (
    <section className="space-y-8">
      <SectionHeading
        eyebrow="Results Preview"
        title="Before & After Gallery"
        description="A preview of treatment outcomes across injectables, skin rejuvenation, and advanced services. Individual results vary."
      />
      <GalleryLightbox items={galleryItems} previewCount={6} showViewAllLink />
    </section>
  );
}
