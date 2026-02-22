import { Button } from "@/components/ui/button";
import type { MembershipPlan } from "@/lib/types";

interface MembershipPricingProps {
  plans: MembershipPlan[];
  onSelectPlan?: (planName: string) => void;
  ctaHref?: string;
}

export function MembershipPricing({
  plans,
  onSelectPlan,
  ctaHref = "/membership"
}: MembershipPricingProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {plans.map((plan, index) => (
        <article
          key={plan.name}
          className={`rounded-3xl border p-8 shadow-card ${
            index === 1 ? "border-teal bg-charcoal text-white" : "border-champagne bg-white text-charcoal"
          }`}
        >
          <p className={`text-xs uppercase tracking-[0.22em] ${index === 1 ? "text-champagne" : "text-teal"}`}>
            {plan.tagline}
          </p>
          <h3 className="mt-3 font-serif text-3xl">{plan.name}</h3>
          <p className="mt-3 text-4xl font-semibold">{plan.price}</p>
          <p className={`mt-3 text-sm ${index === 1 ? "text-zinc-200" : "text-stone"}`}>{plan.bestFor}</p>
          <ul className={`mt-6 space-y-3 text-sm ${index === 1 ? "text-zinc-100" : "text-stone"}`}>
            {plan.perks.map((perk) => (
              <li key={perk}>• {perk}</li>
            ))}
          </ul>
          {ctaHref ? (
            <Button className={`mt-8 w-full ${index === 1 ? "bg-champagne text-charcoal hover:bg-white" : ""}`} href={ctaHref}>
              See Membership Options
            </Button>
          ) : (
            <Button
              className={`mt-8 w-full ${index === 1 ? "bg-champagne text-charcoal hover:bg-white" : ""}`}
              onClick={onSelectPlan ? () => onSelectPlan(plan.name) : undefined}
            >
              See Membership Options
            </Button>
          )}
        </article>
      ))}
    </div>
  );
}
