import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { testimonials } from "@/lib/data/testimonials";

export function TestimonialsSection() {
  const featuredTestimonials = testimonials.slice(0, 6);

  return (
    <section className="space-y-8">
      <SectionHeading
        eyebrow="Client Reviews"
        title="Real Feedback from Clients Across Hampton Roads"
        description="Aesthetic goals vary, and so do treatment plans. Here is what recent clients shared about their experience."
      />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {featuredTestimonials.map((testimonial) => (
          <TestimonialCard key={`${testimonial.name}-${testimonial.service}`} testimonial={testimonial} />
        ))}
      </div>
      <Link href="/reviews" className="text-sm font-semibold text-teal hover:text-charcoal">
        See All Testimonials
      </Link>
    </section>
  );
}
