import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <div className="group">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark mb-6">
        {service.image ? (
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
            priority={index < 3}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-serif text-xl text-brown-warm/40">
              {service.title}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <p className="text-xs tracking-[0.2em] uppercase text-brown-warm mb-2">
        {service.tagline}
      </p>
      <h3 className="font-serif text-2xl md:text-3xl text-charcoal mb-3">
        {service.title}
      </h3>
      <p className="text-charcoal-light leading-relaxed mb-5">
        {service.description}
      </p>
      <Link
        href={service.href}
        className="inline-flex items-center text-sm font-medium tracking-wide text-brown hover:text-charcoal transition-colors group/link"
      >
        {service.cta}
        <svg
          className="ml-2 w-4 h-4 transition-transform group-hover/link:translate-x-1"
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
  );
}
