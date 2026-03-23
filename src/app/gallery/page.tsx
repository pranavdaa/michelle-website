import Image from "next/image";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import { galleryImages } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery — La Petite Table",
  description:
    "A visual taste of La Petite Table — pastries, savory dishes, and moments from the kitchen of Chef Michelle Fielding.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="From the Kitchen"
        description="A selection of dishes, pastries, and moments that capture the spirit of La Petite Table."
      />

      {/* Gallery Grid */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Editorial masonry-style grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {/* Large chef image */}
            <div className="relative aspect-[4/3] md:aspect-[3/4] overflow-hidden bg-cream-dark group md:row-span-2">
              <Image
                src={galleryImages[0].src}
                alt={galleryImages[0].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <p className="text-cream text-sm">{galleryImages[0].alt}</p>
              </div>
            </div>

            {/* Pastry image */}
            <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark group">
              <Image
                src={galleryImages[1].src}
                alt={galleryImages[1].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <p className="text-cream text-sm">{galleryImages[1].alt}</p>
              </div>
            </div>

            {/* Savory image */}
            <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark group">
              <Image
                src={galleryImages[2].src}
                alt={galleryImages[2].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <p className="text-cream text-sm">{galleryImages[2].alt}</p>
              </div>
            </div>
          </div>

          {/* Full-width savory image */}
          <div className="mt-4 md:mt-6 relative aspect-[21/9] overflow-hidden bg-cream-dark group">
            <Image
              src={galleryImages[3].src}
              alt={galleryImages[3].alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <p className="text-cream text-sm">{galleryImages[3].alt}</p>
            </div>
          </div>

          {/* Placeholder for future images */}
          <div className="mt-20 text-center">
            <p className="text-sm text-charcoal-light/60 italic">
              More images coming soon as the La Petite Table story continues to
              unfold.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Inspired?"
        title="Let's Create Something Together"
        description="Whether it's pastries, a private dinner, or catering — reach out and let's start planning."
      />
    </>
  );
}
