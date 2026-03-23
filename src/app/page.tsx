import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import { services } from "@/data/services";
import { galleryImages } from "@/data/gallery";

const reasons = [
  {
    title: "Chef-Led & Personal",
    description:
      "Every dish is prepared by Chef Michelle herself. No outsourcing, no shortcuts — just one chef, deeply invested in your experience.",
  },
  {
    title: "Rooted in French Technique",
    description:
      "Years spent cooking in France inform every pastry, sauce, and plate. The foundation is classical, the expression is modern.",
  },
  {
    title: "Seasonal & Handcrafted",
    description:
      "Menus shift with the seasons. Ingredients are chosen at their peak, and every element is made by hand with care and intention.",
  },
  {
    title: "Intimate Scale",
    description:
      "La Petite Table works at a boutique scale by design. Smaller gatherings, personal attention, and food that feels made just for you.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative py-28 lg:py-40 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-5">
              San Francisco
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-charcoal">
              Savory, Pastry,
              <br />
              Private Chef
              <br />& Boutique Catering
            </h1>
            <p className="mt-8 text-lg md:text-xl leading-relaxed text-charcoal-light max-w-xl">
              Chef-led culinary experiences shaped by French tradition, seasonal
              ingredients, and a deep love for bringing people together around a
              thoughtful table.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-3.5 text-sm font-medium tracking-wide text-cream bg-charcoal hover:bg-brown transition-colors"
              >
                Inquire
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center px-8 py-3.5 text-sm font-medium tracking-wide text-charcoal border border-charcoal/20 hover:border-charcoal/40 transition-colors"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brown-warm/20 to-transparent" />
      </section>

      {/* ===== CHEF / TRUST SECTION ===== */}
      <section className="py-24 lg:py-32 bg-ivory">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Chef Image */}
            <div className="relative aspect-[4/3] lg:aspect-[3/4] overflow-hidden bg-cream-dark">
              <Image
                src="/images/chef.jpg"
                alt="Chef Michelle Fielding at work"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>

            {/* Chef Story */}
            <div className="lg:py-8">
              <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-4">
                Meet the Chef
              </p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-charcoal">
                Michelle Fielding
              </h2>
              <div className="mt-6 space-y-5 text-charcoal-light leading-relaxed">
                <p>
                  With fifteen years behind the stove, Michelle&apos;s cooking is
                  shaped by the years she spent living and working in France —
                  where she developed a deep appreciation for the precision,
                  patience, and generosity of French cuisine.
                </p>
                <p>
                  She later brought that foundation to San Francisco, where she
                  launched a catering service centered around communal dining and
                  the simple pleasure of sharing a well-made meal.
                </p>
                <p>
                  Alongside her own work, Michelle continues to cook in
                  restaurant kitchens and as a private chef — always learning,
                  evolving, and exploring the intersection of tradition and
                  modern technique.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center text-sm font-medium tracking-wide text-brown hover:text-charcoal transition-colors group"
                >
                  Read Michelle&apos;s Story
                  <svg
                    className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Offer"
            title="Three Ways to Gather"
            description="Whether it's seasonal pastry for your table, an intimate dinner at home, or catering for a special occasion — every experience is personal, handcrafted, and chef-led."
          />

          <div className="mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-24 lg:py-32 bg-cream-dark">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Approach"
            title="What Sets La Petite Table Apart"
          />

          <div className="mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {reasons.map((reason) => (
              <div key={reason.title} className="border-t border-brown-warm/15 pt-6">
                <h3 className="font-serif text-xl md:text-2xl text-charcoal mb-3">
                  {reason.title}
                </h3>
                <p className="text-charcoal-light leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALLERY PREVIEW ===== */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="From the Kitchen"
            title="A Taste of What We Do"
          />

          <div className="mt-12 lg:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {galleryImages.map((img, i) => (
              <div
                key={img.src}
                className={`relative overflow-hidden bg-cream-dark group ${
                  i === 0 ? "aspect-[3/4]" : "aspect-square"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center text-sm font-medium tracking-wide text-brown hover:text-charcoal transition-colors group"
            >
              View Full Gallery
              <svg
                className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <CTASection
        eyebrow="Let's Work Together"
        title="Planning an Order or Event?"
        description="Whether you're looking for seasonal pastry, an intimate dinner, or elegant catering — we'd love to hear from you."
        ctaText="Get in Touch"
      />
    </>
  );
}
