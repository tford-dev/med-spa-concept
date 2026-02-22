import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" ? "text-center" : "text-left", className)}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-teal">{eyebrow}</p>
      ) : null}
      <h2 className="font-serif text-3xl leading-tight text-charcoal md:text-4xl">{title}</h2>
      {description ? <p className="mt-4 max-w-3xl text-stone">{description}</p> : null}
    </div>
  );
}
