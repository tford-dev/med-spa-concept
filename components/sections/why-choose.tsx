import { SectionHeading } from "@/components/ui/section-heading";
import { whyChooseCards } from "@/lib/data/home";

export function WhyChooseSection() {
  return (
    <section className="space-y-8">
      <SectionHeading
        eyebrow="Why Choose TF Aesthetics"
        title="Premium Care Built on Safety, Skill, and Strategy"
        description="We combine high-touch service with individualized treatment planning so your results evolve naturally over time."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {whyChooseCards.map((card) => (
          <article key={card.title} className="rounded-3xl border border-champagne bg-white p-7 shadow-card">
            <h3 className="font-serif text-2xl text-charcoal">{card.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-stone">{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
