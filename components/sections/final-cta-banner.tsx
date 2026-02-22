"use client";

import { useBooking } from "@/components/booking/booking-context";
import { siteConfig } from "@/lib/site";

export function FinalCtaBanner() {
  const { openBooking } = useBooking();

  return (
    <section className="rounded-[2rem] border border-champagne bg-gradient-to-r from-ivory via-white to-champagne/70 px-6 py-10 shadow-card md:px-10">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.26em] text-teal">Start Here</p>
          <h2 className="mt-2 font-serif text-4xl text-charcoal">Book Your Consultation</h2>
          <p className="mt-3 max-w-3xl text-sm text-stone">
            Consultation-first care, transparent recommendations, and treatment plans tailored to your goals. Results vary by individual and candidacy.
          </p>
          <p className="mt-4 text-sm font-semibold text-charcoal">Call {siteConfig.phone} • {siteConfig.email}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <button
            type="button"
            className="rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white"
            onClick={() => openBooking()}
          >
            Book a Consultation
          </button>
          <a
            href={siteConfig.phoneLink}
            className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal"
          >
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
