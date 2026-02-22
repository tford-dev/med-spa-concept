import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { services } from "@/lib/data/services";

export function FeaturedTreatmentsSection() {
  const featuredServices = services.slice(0, 6);

  return (
    <section className="space-y-8">
      <SectionHeading
        eyebrow="Featured Treatments"
        title="Modern Aesthetic Treatments, Curated Around Your Goals"
        description="Explore our most-requested injectables, skin rejuvenation services, and advanced treatment options across Hampton Roads."
      />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {featuredServices.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
      <div>
        <Link href="/services" className="text-sm font-semibold text-teal hover:text-charcoal">
          View All Treatments
        </Link>
      </div>
    </section>
  );
}
