interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <p
          className="text-sm font-semibold uppercase tracking-[0.22em] text-bronze-600"
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl ${
          light ? 'text-ivory-100' : 'text-forest-950'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            light ? 'text-ivory-100/70' : 'text-forest-900/70'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
