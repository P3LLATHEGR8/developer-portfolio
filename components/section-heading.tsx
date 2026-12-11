export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  light = false,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="grid gap-5 md:grid-cols-[100px_minmax(0,1fr)] md:gap-8">
      <p
        className={`pt-2 font-mono text-xs tracking-[0.16em] ${
          light ? "text-[#C4A7FF]" : "text-[#C4A7FF]"
        }`}
      >
        {index} / {eyebrow}
      </p>
      <div>
        <h2
          className={`max-w-3xl text-3xl font-medium leading-[1.08] tracking-[-0.045em] sm:text-4xl lg:text-5xl ${
            light ? "text-[#F5F2FA]" : "text-[#F5F2FA]"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-5 max-w-2xl text-sm leading-7 sm:text-base ${
              light ? "text-[#AAA2B8]" : "text-[#AAA2B8]"
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
