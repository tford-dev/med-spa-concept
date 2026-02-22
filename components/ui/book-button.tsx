"use client";

import { useBooking } from "@/components/booking/booking-context";
import { cn } from "@/lib/utils";

interface BookButtonProps {
  label?: string;
  service?: string;
  className?: string;
}

export function BookButton({ label = "Book a Consultation", service, className }: BookButtonProps) {
  const { openBooking } = useBooking();

  return (
    <button
      type="button"
      onClick={() => openBooking(service)}
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal",
        className
      )}
    >
      {label}
    </button>
  );
}
