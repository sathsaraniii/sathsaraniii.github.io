type SectionHeadingProps = {
  number: string;
  label: string;
  title: string;
  description?: string;
};

export default function SectionHeading({
  number,
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <p className="mb-4 font-mono text-sm tracking-widest text-accent">
        {number} / {label}
      </p>

      <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}