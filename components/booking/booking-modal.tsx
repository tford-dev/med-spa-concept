"use client";

import { useEffect, useRef } from "react";
import { ConsultationForm } from "@/components/forms/consultation-form";
import { useBooking } from "@/components/booking/booking-context";

export function BookingModal() {
  const { isOpen, selectedService, closeBooking } = useBooking();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeBooking();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      if (!focusableElements || focusableElements.length === 0) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, closeBooking]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          closeBooking();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 md:p-8"
        tabIndex={-1}
      >
        <h2 id="booking-modal-title" className="sr-only">
          Request consultation form
        </h2>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={closeBooking}
          className="absolute right-4 top-4 rounded-full border border-champagne px-3 py-1 text-sm text-charcoal focus-visible:ring-2 focus-visible:ring-teal"
          aria-label="Close booking form"
        >
          Close
        </button>
        <ConsultationForm
          variant="modal"
          title="Start with a Consultation"
          description="Share your goals and preferred timing. Our team will reach out within 1 business day."
          submitLabel="Request Consultation"
          defaultService={selectedService}
          onSuccess={() => {
            window.setTimeout(closeBooking, 1200);
          }}
          className="pt-8"
        />
      </div>
    </div>
  );
}
