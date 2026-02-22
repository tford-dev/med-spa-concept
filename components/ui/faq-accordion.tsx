"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <article key={item.question} className="rounded-2xl border border-champagne bg-white shadow-card">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left focus-visible:ring-2 focus-visible:ring-teal"
              >
                <span className="font-medium text-charcoal">{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn("text-2xl leading-none text-teal transition-transform", isOpen && "rotate-45")}
                >
                  +
                </span>
              </button>
            </h3>
            {isOpen ? (
              <div id={panelId} role="region" aria-labelledby={buttonId}>
                <p className="px-6 pb-6 text-sm leading-relaxed text-stone">{item.answer}</p>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
