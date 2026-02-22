"use client";

import { useMemo, useState } from "react";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import type { Testimonial } from "@/lib/types";

interface ReviewsGridProps {
  testimonials: Testimonial[];
}

const tags = ["All", "Injectables", "Skin", "Laser", "Membership"] as const;

export function ReviewsGrid({ testimonials }: ReviewsGridProps) {
  const [activeTag, setActiveTag] = useState<(typeof tags)[number]>("All");

  const filteredTestimonials = useMemo(() => {
    if (activeTag === "All") {
      return testimonials;
    }

    return testimonials.filter((item) => item.category === activeTag);
  }, [activeTag, testimonials]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActiveTag(tag)}
            className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] ${
              activeTag === tag ? "bg-charcoal text-white" : "border border-champagne bg-white text-charcoal"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredTestimonials.map((testimonial) => (
          <TestimonialCard key={`${testimonial.name}-${testimonial.service}`} testimonial={testimonial} />
        ))}
      </div>
    </div>
  );
}
