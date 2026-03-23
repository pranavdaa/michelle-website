import Link from "next/link";

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  dark?: boolean;
}

export default function CTASection({
  eyebrow,
  title,
  description,
  ctaText = "Inquire",
  ctaHref = "/contact",
  dark = true,
}: CTASectionProps) {
  return (
    <section
      className={`py-24 lg:py-32 ${dark ? "bg-charcoal" : "bg-cream-dark"}`}
    >
      <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
        {eyebrow && (
          <p
            className={`text-sm tracking-[0.2em] uppercase mb-3 ${
              dark ? "text-cream/50" : "text-brown-warm"
            }`}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`font-serif text-3xl md:text-4xl lg:text-5xl leading-tight ${
            dark ? "text-cream" : "text-charcoal"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-5 text-lg leading-relaxed ${
              dark ? "text-cream/70" : "text-charcoal-light"
            }`}
          >
            {description}
          </p>
        )}
        <div className="mt-10">
          <Link
            href={ctaHref}
            className={`inline-flex items-center px-8 py-3.5 text-sm font-medium tracking-wide transition-colors ${
              dark
                ? "text-charcoal bg-cream hover:bg-cream-dark"
                : "text-cream bg-charcoal hover:bg-brown"
            }`}
          >
            {ctaText}
          </Link>
        </div>
      </div>
    </section>
  );
}
