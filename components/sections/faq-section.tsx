import { FaqAccordion } from "@/components/ui/faq-accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import type { FaqItem } from "@/lib/types";

interface FaqSectionProps {
  title: string;
  description?: string;
  items: FaqItem[];
}

export function FaqSection({ title, description, items }: FaqSectionProps) {
  return (
    <section className="space-y-8">
      <SectionHeading eyebrow="FAQ" title={title} description={description} />
      <FaqAccordion items={items} />
    </section>
  );
}
