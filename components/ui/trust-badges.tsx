interface TrustBadgesProps {
  items: string[];
}

export function TrustBadges({ items }: TrustBadgesProps) {
  return (
    <div className="grid gap-4 rounded-3xl border border-champagne bg-white p-6 shadow-card md:grid-cols-5">
      {items.map((item) => (
        <div key={item} className="rounded-2xl bg-ivory px-4 py-3 text-center text-sm font-medium text-charcoal">
          {item}
        </div>
      ))}
    </div>
  );
}
