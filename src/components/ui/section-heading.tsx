interface SectionHeadingProps {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({ id, eyebrow, title, description, align = "center" }: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <header className={`mb-12 max-w-2xl ${alignment}`}>
      {eyebrow && <p className="mb-4 text-xs uppercase tracking-[0.2em] text-brand-muted">{eyebrow}</p>}

      <h2 id={id} className="font-display text-4xl font-medium leading-tight md:text-5xl">
        {title}
      </h2>

      {description && <p className="mt-4 text-brand-muted">{description}</p>}
    </header>
  );
}
