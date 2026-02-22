"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { navigationLinks, siteConfig } from "@/lib/site";
import { useBooking } from "@/components/booking/booking-context";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBooking } = useBooking();

  return (
    <header className="sticky top-0 z-50 border-b border-champagne/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3 rounded-md focus-visible:ring-2 focus-visible:ring-teal" aria-label="TF Aesthetics & Med Spa home">
          <span className="rounded-full bg-charcoal px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
            TF
          </span>
          <span className="text-sm font-semibold tracking-wide text-charcoal md:text-base">TF Aesthetics & Med Spa</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-1 text-sm text-charcoal hover:text-teal focus-visible:ring-2 focus-visible:ring-teal"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={siteConfig.phoneLink}
            className="rounded-md px-1 text-sm font-semibold text-charcoal hover:text-teal focus-visible:ring-2 focus-visible:ring-teal"
            aria-label={`Call ${siteConfig.phone}`}
          >
            {siteConfig.phone}
          </Link>
          <Button onClick={() => openBooking()}>Book a Consultation</Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <Link
            href={siteConfig.phoneLink}
            className="rounded-md px-1 text-xs font-semibold text-charcoal focus-visible:ring-2 focus-visible:ring-teal"
            aria-label={`Call ${siteConfig.phone}`}
          >
            {siteConfig.phone}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="rounded-full border border-champagne px-3 py-1 text-sm text-charcoal focus-visible:ring-2 focus-visible:ring-teal"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-haspopup="menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            Menu
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`border-t border-champagne bg-white px-4 py-4 lg:hidden ${menuOpen ? "block" : "hidden"}`}
      >
        <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-1 py-1 text-sm text-charcoal focus-visible:ring-2 focus-visible:ring-teal"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button
            className="mt-2"
            onClick={() => {
              setMenuOpen(false);
              openBooking();
            }}
          >
            Book a Consultation
          </Button>
          <Button href={siteConfig.phoneLink} variant="ghost">
            Call Now
          </Button>
        </nav>
      </div>
    </header>
  );
}
