import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="section-shell mt-16">
      <section className="rounded-3xl border border-champagne bg-white p-10 text-center shadow-card">
        <p className="text-xs uppercase tracking-[0.24em] text-teal">Page Not Found</p>
        <h1 className="mt-3 font-serif text-5xl text-charcoal">We Couldn&apos;t Find That Page</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-stone">
          Explore our services, location pages, and consultation options to get started.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white">
            Return Home
          </Link>
          <Link href="/services" className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold text-charcoal">
            View Services
          </Link>
        </div>
      </section>
    </div>
  );
}
