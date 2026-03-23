import Image from "next/image";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Boutique Catering — La Petite Table",
  description:
    "Elegant small-scale catering for gatherings, celebrations, and events. Warm, tailored, and rooted in communal dining by Chef Michelle Fielding.",
};

const eventTypes = [
  {
    title: "Dinner Parties",
    description:
      "Multi-course, family-style, or plated — designed for intimate groups who want beautiful food without the fuss.",
  },
  {
    title: "Celebrations & Milestones",
    description:
      "Birthdays, engagements, holidays, and the moments in between. Menus shaped by the occasion and the people around the table.",
  },
  {
    title: "Corporate & Creative Events",
    description:
      "Refined catering for smaller corporate gatherings, launches, photo shoots, and creative projects that need food with character.",
  },
  {
    title: "Brunch & Daytime Gatherings",
    description:
      "Morning-through-afternoon menus built around seasonal pastries, shared plates, and the kind of food that makes people linger.",
  },
];

const formats = [
  {
    title: "Family-Style",
    description:
      "Large platters placed at the center of the table for guests to share. Communal, generous, and the way Michelle loves to feed people.",
  },
  {
    title: "Plated Service",
    description:
      "Individual courses prepared and plated for each guest. Elegant, refined, and suited for more formal occasions.",
  },
  {
    title: "Grazing & Boards",
    description:
      "Beautiful, abundant spreads designed for mingling — seasonal produce, artisan cheeses, charcuterie, and handmade accompaniments.",
  },
];

export default function CateringPage() {
  return (
    <>
      <PageHero
        eyebrow="Boutique Catering"
        title="Warm, Tailored, Communal"
        description="Elegant small-scale catering designed around your gathering — rooted in shared food, seasonal menus, and personal attention."
      />

      {/* Intro */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
              <Image
                src="/images/savory-2.jpg"
                alt="Seasonal asparagus dish by La Petite Table"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>

            <div>
              <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-3">
                Our Approach
              </p>
              <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal mb-6">
                Catering That Feels Personal
              </h2>
              <div className="space-y-4 text-charcoal-light leading-relaxed">
                <p>
                  La Petite Table&apos;s catering grew out of Michelle&apos;s love for
                  communal dining — the idea that food tastes better when
                  it&apos;s shared, and that the best events feel like an extension
                  of home.
                </p>
                <p>
                  This isn&apos;t large-scale, impersonal catering. Every event is
                  treated as its own project — menus are written from scratch,
                  ingredients are sourced seasonally, and the presentation is
                  always intentional and warm.
                </p>
                <p>
                  Whether you&apos;re planning a seated dinner for twelve or a casual
                  gathering for thirty, the approach is the same: know the
                  occasion, understand the people, and cook food that brings
                  them together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-24 lg:py-32 bg-cream-dark">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-3">
              Events We Love
            </p>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal">
              Occasions & Gatherings
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {eventTypes.map((event) => (
              <div
                key={event.title}
                className="border-t border-brown-warm/15 pt-6"
              >
                <h3 className="font-serif text-xl md:text-2xl text-charcoal mb-3">
                  {event.title}
                </h3>
                <p className="text-charcoal-light leading-relaxed">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Formats */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-3">
              Service Styles
            </p>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal">
              How We Serve
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {formats.map((format) => (
              <div
                key={format.title}
                className="text-center border-t border-brown-warm/15 pt-8"
              >
                <h3 className="font-serif text-xl md:text-2xl text-charcoal mb-3">
                  {format.title}
                </h3>
                <p className="text-charcoal-light leading-relaxed">
                  {format.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Plan Your Event"
        title="Let's Bring Your Gathering to Life"
        description="Tell us about your event — the size, the occasion, the vibe you're going for — and we'll build a menu around it."
        ctaText="Request a Quote"
      />
    </>
  );
}
