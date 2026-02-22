interface ProcessStep {
  title: string;
  detail: string;
}

interface ProcessTimelineProps {
  steps: ProcessStep[];
}

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <section className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.26em] text-teal">Our Process</p>
        <h2 className="mt-2 font-serif text-4xl text-charcoal">From Consultation to Maintenance</h2>
      </div>
      <div className="grid gap-4">
        {steps.map((step, index) => (
          <article key={step.title} className="rounded-2xl border border-champagne bg-white p-6 shadow-card">
            <p className="text-xs uppercase tracking-[0.18em] text-teal">Step {index + 1}</p>
            <h3 className="mt-2 font-serif text-2xl text-charcoal">{step.title}</h3>
            <p className="mt-2 text-sm text-stone">{step.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
