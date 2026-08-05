import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div className={`flex flex-col ${isCenter ? "items-center text-center" : "items-start text-left"}`}>
      <Reveal>
        <span className="eyebrow text-xs sm:text-sm text-gold">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight ${
            light ? "text-ink" : "text-cream"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      <div className="mt-5 h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-5 max-w-xl text-base sm:text-lg leading-relaxed ${
              light ? "text-ink/70" : "text-cream-dim"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
