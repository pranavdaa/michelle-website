export interface Service {
  title: string;
  slug: string;
  tagline: string;
  description: string;
  cta: string;
  href: string;
  image?: string;
}

export const services: Service[] = [
  {
    title: "Savory Pastry",
    slug: "pastries",
    tagline: "Handcrafted & Seasonal",
    description:
      "Handcrafted, seasonal pastry for entertaining, brunch tables, gatherings, gifting, and custom orders. Each piece is shaped by French technique and the best ingredients the season offers.",
    cta: "Explore Pastries",
    href: "/pastries",
    image: "/images/pastry.jpg",
  },
  {
    title: "Private Chef",
    slug: "private-chef",
    tagline: "Intimate Dining Experiences",
    description:
      "Intimate in-home meals and curated dining experiences for special occasions and thoughtful gatherings. A personally crafted menu, prepared and served in the comfort of your home.",
    cta: "Learn More",
    href: "/private-chef",
    image: "/images/savory-1.jpg",
  },
  {
    title: "Boutique Catering",
    slug: "catering",
    tagline: "Warm & Tailored",
    description:
      "Elegant small-scale catering for gatherings, celebrations, and events. Rooted in communal dining and designed around your occasion with a warm, personal approach.",
    cta: "Plan Your Event",
    href: "/catering",
    image: "/images/savory-2.jpg",
  },
];
