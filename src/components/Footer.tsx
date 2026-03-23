import Link from "next/link";
import { navigationLinks } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link
              href="/"
              className="font-serif text-2xl text-cream tracking-wide"
            >
              La Petite Table
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-cream/60 max-w-xs">
              Savory pastry, private chef services, and boutique catering.
              Chef-led culinary experiences rooted in French technique and
              seasonal craft.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg text-cream mb-4">Explore</h3>
            <ul className="space-y-2.5">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/60 hover:text-cream transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg text-cream mb-4">
              Get in Touch
            </h3>
            <div className="space-y-3 text-sm text-cream/60">
              <p>
                <a
                  href="mailto:michefield7@gmail.com"
                  className="hover:text-cream transition-colors"
                >
                  michefield7@gmail.com
                </a>
              </p>
              <p>San Francisco, California</p>
            </div>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center px-5 py-2.5 text-sm font-medium tracking-wide text-charcoal bg-cream hover:bg-cream-dark transition-colors"
              >
                Inquire Now
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-cream/40">
            &copy; {new Date().getFullYear()} La Petite Table. All rights
            reserved.
          </p>
          <p className="text-xs text-cream/40">
            Chef Michelle Fielding &middot; San Francisco
          </p>
        </div>
      </div>
    </footer>
  );
}
