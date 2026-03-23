interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="py-20 lg:py-28 bg-cream-dark">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
        {eyebrow && (
          <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-4">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-charcoal">
          {title}
        </h1>
        {description && (
          <p className="mt-6 text-lg md:text-xl leading-relaxed text-charcoal-light max-w-2xl mx-auto">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
