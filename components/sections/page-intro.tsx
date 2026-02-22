interface PageIntroProps {
  eyebrow?: string;
  title: string;
  description: string;
}

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="rounded-[2rem] border border-champagne bg-white px-6 py-12 shadow-card md:px-10">
      {eyebrow ? <p className="text-xs uppercase tracking-[0.26em] text-teal">{eyebrow}</p> : null}
      <h1 className="mt-3 max-w-4xl font-serif text-5xl leading-tight text-charcoal">{title}</h1>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-stone md:text-base">{description}</p>
    </section>
  );
}
