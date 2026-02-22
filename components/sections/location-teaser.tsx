import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { locations } from "@/lib/data/locations";

export function LocationTeaserSection() {
  return (
    <section className="space-y-8">
      <SectionHeading
        eyebrow="Service Areas"
        title="Serving Hampton Roads, Virginia"
        description="Explore city-specific pages for local treatment details, FAQs, and featured services."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((location) => (
          <Link
            key={location.slug}
            href={`/locations/${location.slug}`}
            className="rounded-2xl border border-champagne bg-white px-5 py-4 text-sm font-semibold text-charcoal shadow-card transition hover:border-teal hover:text-teal"
          >
            Med Spa in {location.city}, VA
          </Link>
        ))}
      </div>
    </section>
  );
}
