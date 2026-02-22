"use client";

import { useBooking } from "@/components/booking/booking-context";
import { siteConfig } from "@/lib/site";

export function ExitIntentBanner() {
  const { openBooking } = useBooking();

  return (
    <section className="rounded-[2rem] border border-teal/30 bg-gradient-to-r from-teal to-charcoal px-6 py-10 text-white shadow-luxe md:px-10">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.26em] text-champagne">Before You Go</p>
          <h2 className="mt-2 font-serif text-4xl">Claim Your Personalized Treatment Plan</h2>
          <p className="mt-3 max-w-3xl text-sm text-zinc-100">
            Start with a consultation and get a tailored recommendation for injectables, skin, laser, or membership-based maintenance.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <button
            type="button"
            onClick={() => openBooking()}
            className="rounded-full bg-champagne px-6 py-3 text-sm font-semibold text-charcoal"
          >
            Book Consultation
          </button>
          <a
            href={siteConfig.phoneLink}
            className="rounded-full border border-zinc-200 px-6 py-3 text-sm font-semibold text-white"
          >
            Call Now ({siteConfig.phone})
          </a>
        </div>
      </div>
    </section>
  );
}
