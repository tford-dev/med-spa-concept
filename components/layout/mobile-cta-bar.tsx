"use client";

import { useBooking } from "@/components/booking/booking-context";
import { siteConfig } from "@/lib/site";

export function MobileCtaBar() {
  const { openBooking } = useBooking();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-champagne bg-white p-3 shadow-luxe lg:hidden">
      <div className="mx-auto flex max-w-7xl gap-3">
        <a
          href={siteConfig.phoneLink}
          className="flex-1 rounded-full border border-charcoal px-4 py-3 text-center text-sm font-semibold text-charcoal focus-visible:ring-2 focus-visible:ring-teal"
          aria-label={`Call ${siteConfig.phone}`}
        >
          Call Now
        </a>
        <button
          type="button"
          onClick={() => openBooking()}
          className="flex-1 rounded-full bg-teal px-4 py-3 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
        >
          Book Consultation
        </button>
      </div>
    </div>
  );
}
