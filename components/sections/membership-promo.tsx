import Link from "next/link";

export function MembershipPromoSection() {
  return (
    <section className="overflow-hidden rounded-[2rem] border border-champagne bg-charcoal px-6 py-10 text-white shadow-luxe md:px-10">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-champagne">Membership Spotlight</p>
          <h2 className="mt-2 font-serif text-4xl">TF Glow Membership</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-200">
            Stay consistent with monthly treatment credits, member pricing, and priority booking. Sample tiers start at $199/mo and are customized during consultation.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-zinc-100">
            <li>• Priority booking and support</li>
            <li>• Monthly treatment value and maintenance structure</li>
            <li>• Member-only add-on pricing and annual consult reviews</li>
          </ul>
        </div>
        <div className="rounded-3xl border border-zinc-700 bg-zinc-900/60 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-champagne">Sample Pricing</p>
          <p className="mt-3 text-2xl font-semibold">Glow Essential: $199/mo</p>
          <p className="mt-1 text-2xl font-semibold">Glow Plus: $349/mo</p>
          <p className="mt-1 text-2xl font-semibold">Luxe Glow: $499/mo</p>
          <p className="mt-3 text-xs text-zinc-300">Example package pricing. Consultation required.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/membership" className="rounded-full bg-champagne px-5 py-2 text-sm font-semibold text-charcoal">
              See Membership Options
            </Link>
            <Link href="/contact" className="rounded-full border border-zinc-400 px-5 py-2 text-sm font-semibold text-white">
              Start with a Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
