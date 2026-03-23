import Image from "next/image";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Private Chef — La Petite Table",
  description:
    "Intimate in-home dining experiences by Chef Michelle Fielding. Curated menus, personal service, and seasonal French-inspired cuisine in the comfort of your home.",
};

const occasions = [
  {
    title: "Intimate Dinners",
    description:
      "A multi-course meal prepared and served in your home for you and your closest guests. Think of it as a restaurant experience, without leaving your dining room.",
  },
  {
    title: "Special Celebrations",
    description:
      "Birthdays, anniversaries, milestones — occasions that deserve a meal as thoughtful as the moment. Menus are tailored to you and your guests.",
  },
  {
    title: "Date Nights",
    description:
      "An elegant dinner for two, personally prepared and served at home. A quiet, memorable evening built around exceptional food and wine pairings.",
  },
  {
    title: "Small Gatherings",
    description:
      "Hosting friends or family? Let Michelle handle the food so you can be present for the conversation. Relaxed, refined, and entirely taken care of.",
  },
];

export default function PrivateChefPage() {
  return (
    <>
      <PageHero
        eyebrow="Private Chef"
        title="Your Table, Your Menu, Your Evening"
        description="An intimate dining experience prepared and served in the comfort of your home — personally crafted by Chef Michelle."
      />

      {/* Intro */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-3">
                The Experience
              </p>
              <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal mb-6">
                More Than a Meal
              </h2>
              <div className="space-y-4 text-charcoal-light leading-relaxed">
                <p>
                  A private chef experience with La Petite Table is about more
                  than what&apos;s on the plate. It&apos;s the ease of being in your own
                  home, the anticipation of watching a meal come together in
                  your kitchen, and the freedom to simply enjoy the evening.
                </p>
                <p>
                  Michelle handles everything — from menu planning and
                  ingredient sourcing to preparation, plating, and cleanup. Your
                  only job is to sit down and enjoy the food with the people
                  who matter to you.
                </p>
                <p>
                  Every menu is built from scratch, shaped by the season, your
                  preferences, and the kind of evening you want to create.
                  There are no fixed menus — only starting points for a
                  conversation about what you&apos;d love to eat.
                </p>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
              <Image
                src="/images/savory-1.jpg"
                alt="Elegant plated dish by Chef Michelle"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Occasions */}
      <section className="py-24 lg:py-32 bg-cream-dark">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-3">
              Perfect For
            </p>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal">
              Occasions We Love
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {occasions.map((occasion) => (
              <div
                key={occasion.title}
                className="border-t border-brown-warm/15 pt-6"
              >
                <h3 className="font-serif text-xl md:text-2xl text-charcoal mb-3">
                  {occasion.title}
                </h3>
                <p className="text-charcoal-light leading-relaxed">
                  {occasion.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-3">
            How It Works
          </p>
          <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal mb-10">
            From Inquiry to Table
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
            {[
              {
                step: "01",
                title: "Share Your Vision",
                description:
                  "Tell us about the occasion, the number of guests, any dietary preferences, and the kind of evening you have in mind.",
              },
              {
                step: "02",
                title: "Menu & Planning",
                description:
                  "Michelle will propose a seasonal menu tailored to your event. Together, you'll refine the details until everything feels right.",
              },
              {
                step: "03",
                title: "The Evening",
                description:
                  "Michelle arrives, sets up, cooks, plates, and serves. At the end of the night, the kitchen is left clean and you're left with a beautiful memory.",
              },
            ].map((item) => (
              <div key={item.step}>
                <span className="font-serif text-3xl text-brown-warm/30">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl text-charcoal mt-2 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-charcoal-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Book a Private Chef"
        title="Let's Plan Your Evening"
        description="Share the details of your occasion, and Michelle will craft a menu and experience designed around you."
        ctaText="Book an Experience"
      />
    </>
  );
}
