import type { Testimonial } from "@/lib/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-champagne bg-white p-6 shadow-card">
      <div className="mb-4 flex items-center justify-between text-sm">
        <span className="font-semibold text-charcoal">{testimonial.name}</span>
        <span className="text-stone">{testimonial.location}</span>
      </div>
      <p className="mb-5 flex-1 text-sm leading-relaxed text-stone">“{testimonial.quote}”</p>
      <div className="flex items-center justify-between text-xs">
        <span className="rounded-full bg-ivory px-3 py-1 font-medium text-charcoal">{testimonial.category}</span>
        <span className="font-semibold text-teal">{"★".repeat(testimonial.rating)}</span>
      </div>
      <p className="mt-3 text-xs uppercase tracking-[0.18em] text-stone">{testimonial.service}</p>
    </article>
  );
}
