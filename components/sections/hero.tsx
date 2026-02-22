"use client";

import Image from "next/image";
import Link from "next/link";
import { ConsultationForm } from "@/components/forms/consultation-form";
import { useBooking } from "@/components/booking/booking-context";
import { siteConfig } from "@/lib/site";

export function HeroSection() {
  const { openBooking } = useBooking();

  return (
    <section className="relative isolate overflow-hidden rounded-[2.2rem] border border-champagne bg-charcoal text-white shadow-luxe">
      <Image
        src="/images/sections/hero-consultation.jpg"
        alt="Luxury med spa consultation room with natural light"
        fill
        className="object-cover opacity-55"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/75 to-charcoal/55" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
        <div className="animate-fade-up space-y-6">
          <p className="text-xs uppercase tracking-[0.28em] text-champagne">Hampton Roads Luxury Med Spa</p>
          <h1 className="max-w-xl font-serif text-5xl leading-tight md:text-6xl">
            Refined Aesthetics. Personalized Care. Results You Can Feel Good About.
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-200 md:text-base">
            TF Aesthetics & Med Spa delivers consultation-first injectables, skin treatments, and advanced rejuvenation plans across Virginia Beach, Norfolk, Chesapeake, Suffolk, Portsmouth, and Williamsburg.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openBooking()}
              className="rounded-full bg-champagne px-6 py-3 text-sm font-semibold text-charcoal transition hover:bg-white focus-visible:ring-2 focus-visible:ring-white"
            >
              Book Consultation
            </button>
            <Link
              href={siteConfig.phoneLink}
              className="rounded-full border border-zinc-200 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-charcoal focus-visible:ring-2 focus-visible:ring-white"
            >
              Call Now ({siteConfig.phone})
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-teal bg-teal/80 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal focus-visible:ring-2 focus-visible:ring-white"
            >
              View Treatments
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-champagne/80 bg-ivory p-6 text-charcoal shadow-[0_24px_56px_rgba(20,18,15,0.3)]">
          <ConsultationForm
            variant="hero"
            title="Request Consultation"
            description="Tell us what you want to treat and your preferred appointment timing."
            submitLabel="Start with a Consultation"
          />
        </div>
      </div>
    </section>
  );
}
