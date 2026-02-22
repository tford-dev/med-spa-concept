import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/types";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-champagne bg-white shadow-card transition hover:-translate-y-1 hover:shadow-luxe">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={service.heroImage}
          alt={`${service.name} treatment preview at TF Aesthetics & Med Spa`}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-4 p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">{service.category}</p>
        <h3 className="font-serif text-2xl text-charcoal">{service.name}</h3>
        <p className="text-sm text-stone">{service.teaser}</p>
        <Link href={`/services/${service.slug}`} className="inline-flex text-sm font-semibold text-teal hover:text-charcoal">
          View Treatment Details
        </Link>
      </div>
    </article>
  );
}
