import Image from "next/image";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Savory Pastry — La Petite Table",
  description:
    "Handcrafted, seasonal pastry for entertaining, brunch, gifting, and custom orders. Rooted in French technique by Chef Michelle Fielding.",
};

const pastryTypes = [
  {
    name: "Savory Tarts & Galettes",
    description:
      "Buttery, flaky pastry filled with seasonal vegetables, rich cheeses, and fresh herbs. Perfect for brunch tables, gatherings, or a quiet evening in.",
  },
  {
    name: "Hand Pies & Turnovers",
    description:
      "Individually portioned, golden-crusted pastries with savory fillings that change with the season. Ideal for entertaining or gifting.",
  },
  {
    name: "Pâtisserie & French Classics",
    description:
      "Traditional French pastry techniques applied to both sweet and savory creations — from charlottes and choux to laminated doughs and tart shells.",
  },
  {
    name: "Custom & Seasonal Orders",
    description:
      "Have something specific in mind? Michelle works with clients to create bespoke pastry selections tailored to your occasion, preferences, and dietary needs.",
  },
];

export default function PastriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Savory Pastry"
        title="Handcrafted, Seasonal, Made to Order"
        description="Each pastry is shaped by French technique, seasonal ingredients, and the belief that something handmade always tastes better."
      />

      {/* Featured Image + Intro */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
              <Image
                src="/images/pastry.jpg"
                alt="Berry charlotte pastry by La Petite Table"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>

            <div>
              <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-3">
                The Pastry Offering
              </p>
              <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal mb-6">
                French Technique, California Seasons
              </h2>
              <div className="space-y-4 text-charcoal-light leading-relaxed">
                <p>
                  La Petite Table&apos;s pastries are built on classical French
                  foundations — laminated doughs, proper fermentation, and
                  the kind of patient technique that can&apos;t be rushed.
                </p>
                <p>
                  But the ingredients are driven by what&apos;s best right now.
                  Seasonal fruits, local produce, and handpicked herbs make
                  their way into tarts, galettes, hand pies, and more — each
                  one made from scratch, by hand, in small batches.
                </p>
                <p>
                  Whether you&apos;re hosting a brunch, gifting something
                  thoughtful, or simply want something beautiful on your table —
                  every pastry is made with the same care and attention.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pastry Types */}
      <section className="py-24 lg:py-32 bg-cream-dark">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-3">
              What We Make
            </p>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal">
              The Selection
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {pastryTypes.map((pastry) => (
              <div
                key={pastry.name}
                className="border-t border-brown-warm/15 pt-6"
              >
                <h3 className="font-serif text-xl md:text-2xl text-charcoal mb-3">
                  {pastry.name}
                </h3>
                <p className="text-charcoal-light leading-relaxed">
                  {pastry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ordering Info */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-3">
            How to Order
          </p>
          <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal mb-6">
            Ordering & Lead Time
          </h2>
          <div className="space-y-4 text-charcoal-light leading-relaxed">
            <p>
              All pastries are made to order. Please allow at least 48 hours
              for standard orders and up to a week for larger or custom
              requests.
            </p>
            <p>
              To place an order, simply reach out with the details of what
              you&apos;re looking for — the occasion, the number of guests, any
              preferences or dietary notes — and Michelle will work with you to
              put together something perfect.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Ready to Order?"
        title="Let's Talk Pastries"
        description="Share the details of your occasion and preferences, and we'll craft something seasonal and handmade just for you."
        ctaText="Place an Inquiry"
      />
    </>
  );
}
