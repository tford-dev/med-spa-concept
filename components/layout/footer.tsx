import Link from "next/link";
import { navigationLinks, siteConfig } from "@/lib/site";
import { locations } from "@/lib/data/locations";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-champagne bg-charcoal pb-24 pt-14 text-zinc-100 md:pb-12">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-4 md:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-champagne">TF Aesthetics & Med Spa</p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-300">
            Refined aesthetics care for clients across Hampton Roads, Virginia. Consultation required for all treatment plans.
          </p>
          <p className="mt-4 text-sm font-semibold text-white">{siteConfig.phone}</p>
          <p className="text-sm text-zinc-300">{siteConfig.email}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-champagne">Quick Links</h2>
          <ul className="mt-4 space-y-3 text-sm text-zinc-300">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-champagne">Popular Services</h2>
          <ul className="mt-4 space-y-3 text-sm text-zinc-300">
            <li>
              <Link href="/services/botox" className="hover:text-white">
                Botox
              </Link>
            </li>
            <li>
              <Link href="/services/lip-filler" className="hover:text-white">
                Lip Filler
              </Link>
            </li>
            <li>
              <Link href="/services/microneedling" className="hover:text-white">
                Microneedling
              </Link>
            </li>
            <li>
              <Link href="/services/laser-hair-removal" className="hover:text-white">
                Laser Hair Removal
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-champagne">Service Areas</h2>
          <ul className="mt-4 space-y-3 text-sm text-zinc-300">
            {locations.map((location) => (
              <li key={location.slug}>
                <Link href={`/locations/${location.slug}`} className="hover:text-white">
                  {location.city}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-zinc-700 px-4 pt-6 text-xs text-zinc-400 md:px-8">
        <p>© {new Date().getFullYear()} TF Aesthetics & Med Spa. All rights reserved.</p>
        <p className="mt-2">
          Disclaimer: Treatment outcomes vary by individual. Consultation and candidacy review are required before any treatment.
        </p>
      </div>
    </footer>
  );
}
