import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageIntro } from "@/components/sections/page-intro";
import { ConsultationForm } from "@/components/forms/consultation-form";
import { siteConfig } from "@/lib/site";
import { locations } from "@/lib/data/locations";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Contact TF Aesthetics & Med Spa",
  description:
    "Book your consultation at TF Aesthetics & Med Spa. Call 757-814-5785 or submit the contact form for personalized treatment planning.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" }
          ])
        }
      />

      <div className="section-shell mt-10 space-y-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }]} />

        <PageIntro
          eyebrow="Contact"
          title="Book Your Consultation"
          description="Tell us what you are looking to treat and our team will follow up within 1 business day."
        />

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-champagne bg-white p-7 shadow-card">
            <ConsultationForm
              title="Request Consultation"
              description="Complete the form below and we will reach out within 1 business day."
              submitLabel="Book Consultation"
            />
          </div>

          <div className="space-y-6">
            <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
              <h2 className="font-serif text-3xl text-charcoal">Clinic Contact</h2>
              <p className="mt-3 text-sm text-stone">Phone: {siteConfig.phone}</p>
              <p className="text-sm text-stone">Email: {siteConfig.email}</p>
              <p className="mt-3 text-sm text-stone">Primary Service Area: Hampton Roads, Virginia</p>
            </article>

            <article className="rounded-3xl border border-champagne bg-white p-6 shadow-card">
              <h2 className="font-serif text-3xl text-charcoal">Hours (Sample)</h2>
              <ul className="mt-3 space-y-2 text-sm text-stone">
                <li>Mon - Fri: 9:00 AM - 6:00 PM</li>
                <li>Saturday: 10:00 AM - 3:00 PM</li>
                <li>Sunday: By appointment</li>
              </ul>
            </article>

            <article className="overflow-hidden rounded-3xl border border-champagne bg-white shadow-card">
              <div className="relative h-52">
                <Image
                  src="/images/sections/contact-location.jpg"
                  alt="Exterior style image representing med spa location access"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h2 className="font-serif text-2xl text-charcoal">Service Areas</h2>
                <p className="mt-2 text-sm text-stone">Virginia Beach, Norfolk, Chesapeake, Suffolk, Portsmouth, Williamsburg</p>
              </div>
            </article>
          </div>
        </section>

        <section className="rounded-3xl border border-champagne bg-white p-7 shadow-card">
          <h2 className="font-serif text-3xl text-charcoal">Local Coverage</h2>
          <div className="mt-4 grid gap-3 text-sm text-stone md:grid-cols-2">
            {locations.map((location) => (
              <p key={location.slug}>• Serving {location.city}, VA and nearby Hampton Roads communities</p>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
