import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { BookingProvider } from "@/components/booking/booking-context";
import { BookingModal } from "@/components/booking/booking-modal";
import { JsonLd } from "@/components/seo/json-ld";
import { localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "TF Aesthetics & Med Spa | Luxury Med Spa in Hampton Roads, VA",
    template: "%s | TF Aesthetics & Med Spa"
  },
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "TF Aesthetics & Med Spa | Luxury Med Spa in Hampton Roads, VA",
    description: siteConfig.description,
    images: [
      {
        url: "/images/brand/social-default.jpg",
        width: 1400,
        height: 933,
        alt: "TF Aesthetics & Med Spa treatment room"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "TF Aesthetics & Med Spa",
    description: siteConfig.description,
    images: ["/images/brand/social-default.jpg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-teal focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <BookingProvider>
          <JsonLd data={organizationSchema()} />
          <JsonLd data={websiteSchema()} />
          <JsonLd data={localBusinessSchema()} />
          <Header />
          <main id="main-content" className="pb-12">
            {children}
          </main>
          <Footer />
          <MobileCtaBar />
          <BookingModal />
        </BookingProvider>
      </body>
    </html>
  );
}
