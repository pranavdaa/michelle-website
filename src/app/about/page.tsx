import Image from "next/image";
import type { Metadata } from "next";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About — La Petite Table",
  description:
    "The story of Chef Michelle Fielding — fifteen years of cooking shaped by French technique, communal dining, and a dedication to seasonal craft.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="The Story Behind the Table"
        description="Fifteen years of cooking, shaped by French tradition, communal dining, and an unwavering dedication to seasonal craft."
      />

      {/* Chef Portrait & Intro */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div className="relative aspect-[3/4] overflow-hidden bg-cream-dark sticky top-28">
              <Image
                src="/images/chef.jpg"
                alt="Chef Michelle Fielding"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>

            <div className="lg:py-8 space-y-12">
              {/* French Foundations */}
              <div>
                <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-3">
                  Where It Began
                </p>
                <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal mb-6">
                  Learned in France
                </h2>
                <div className="space-y-4 text-charcoal-light leading-relaxed">
                  <p>
                    Michelle Fielding&apos;s culinary path began in earnest during the
                    years she spent living in France. It was there — in the
                    markets, the kitchens, and at the family tables of the people
                    she cooked alongside — that she developed the foundations
                    that still guide her work today.
                  </p>
                  <p>
                    French cuisine taught her patience. The importance of a
                    properly built stock, the discipline of a clean mise en
                    place, and the belief that great food doesn&apos;t need to be
                    complicated — it needs to be honest, seasonal, and made
                    with care.
                  </p>
                </div>
              </div>

              {/* Los Angeles */}
              <div>
                <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-3">
                  The Next Chapter
                </p>
                <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal mb-6">
                  Rooted in Los Angeles
                </h2>
                <div className="space-y-4 text-charcoal-light leading-relaxed">
                  <p>
                    After returning from France, Michelle settled in San Francisco
                    and launched a catering service built around the idea that
                    the best meals happen when people gather around a shared
                    table.
                  </p>
                  <p>
                    Her work in San Francisco became defined by communal dining — long
                    tables, passed plates, and menus designed to encourage
                    conversation and connection. The food was always French at
                    its core, but the spirit was warm, generous, and
                    distinctly Californian.
                  </p>
                </div>
              </div>

              {/* Continued Growth */}
              <div>
                <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-3">
                  Always Evolving
                </p>
                <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal mb-6">
                  Still Learning, Still Cooking
                </h2>
                <div className="space-y-4 text-charcoal-light leading-relaxed">
                  <p>
                    Alongside her own catering and pastry work, Michelle
                    continues to cook in restaurant kitchens and as a private
                    chef. Not because she has to, but because she wants to keep
                    learning.
                  </p>
                  <p>
                    Every kitchen teaches something different — new flavours, new
                    techniques, new ways of approaching a plate. That constant
                    curiosity is what keeps her food evolving, and what keeps
                    La Petite Table feeling fresh and intentional.
                  </p>
                </div>
              </div>

              {/* Philosophy */}
              <div className="border-t border-brown-warm/15 pt-10">
                <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal mb-6">
                  The Philosophy
                </h2>
                <div className="space-y-4 text-charcoal-light leading-relaxed">
                  <p>
                    La Petite Table is built on a few simple beliefs: that good
                    food should feel personal, that seasonality is not a trend
                    but a practice, and that the people you cook for deserve your
                    full attention.
                  </p>
                  <p>
                    Whether it&apos;s a box of hand-laminated pastries for a Saturday
                    brunch, a four-course dinner prepared in your kitchen, or
                    catering for an intimate celebration — the approach is always
                    the same. Thoughtful, seasonal, made with care, and
                    served with warmth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Work Together"
        title="Let's Create Something Beautiful"
        description="Whether it's pastries, a private dinner, or catering for your next gathering — reach out and let's start the conversation."
      />
    </>
  );
}
