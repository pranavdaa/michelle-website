"use client";

import { useState } from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

const serviceOptions = [
  "Savory Pastry",
  "Private Chef",
  "Catering",
  "Other",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    eventDate: "",
    guestCount: "",
    location: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In production, this would send to an API endpoint
    // For now, show confirmation and provide email
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Start a Conversation"
        description="Whether you have a specific event in mind or simply want to learn more, we'd love to hear from you."
      />

      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <p className="text-sm tracking-[0.2em] uppercase text-brown-warm mb-3">
                Get in Touch
              </p>
              <h2 className="font-serif text-3xl md:text-4xl leading-tight text-charcoal mb-6">
                We&apos;d Love to Hear From You
              </h2>
              <div className="space-y-6 text-charcoal-light leading-relaxed">
                <p>
                  Fill out the form with the details of your inquiry, and
                  Michelle will be in touch within 24–48 hours to discuss your
                  needs.
                </p>
                <p>
                  Prefer to email directly? You can reach us at:
                </p>
                <a
                  href="mailto:michefield7@gmail.com"
                  className="inline-block text-brown hover:text-charcoal transition-colors font-medium"
                >
                  michefield7@gmail.com
                </a>
              </div>

              <div className="mt-12 border-t border-brown-warm/15 pt-8">
                <h3 className="font-serif text-xl text-charcoal mb-4">
                  What to Include
                </h3>
                <ul className="space-y-2 text-sm text-charcoal-light">
                  <li>The type of service you&apos;re interested in</li>
                  <li>Approximate date and location</li>
                  <li>Number of guests</li>
                  <li>Any dietary preferences or special requests</li>
                  <li>Your vision for the occasion</li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="bg-cream-dark p-12 text-center">
                  <h3 className="font-serif text-2xl text-charcoal mb-4">
                    Thank You
                  </h3>
                  <p className="text-charcoal-light leading-relaxed mb-6">
                    Your inquiry has been received. Michelle will be in touch
                    within 24–48 hours.
                  </p>
                  <p className="text-sm text-charcoal-light">
                    In the meantime, you can also reach us directly at{" "}
                    <a
                      href="mailto:michefield7@gmail.com"
                      className="text-brown hover:text-charcoal transition-colors"
                    >
                      michefield7@gmail.com
                    </a>
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Name <span className="text-brown-warm">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-ivory border border-brown-warm/20 text-charcoal placeholder-charcoal-light/40 focus:outline-none focus:border-brown transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Email <span className="text-brown-warm">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-ivory border border-brown-warm/20 text-charcoal placeholder-charcoal-light/40 focus:outline-none focus:border-brown transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  {/* Phone & Service Type */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-ivory border border-brown-warm/20 text-charcoal placeholder-charcoal-light/40 focus:outline-none focus:border-brown transition-colors"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="serviceType"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Service Type{" "}
                        <span className="text-brown-warm">*</span>
                      </label>
                      <select
                        id="serviceType"
                        name="serviceType"
                        required
                        value={formData.serviceType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-ivory border border-brown-warm/20 text-charcoal focus:outline-none focus:border-brown transition-colors appearance-none"
                      >
                        <option value="">Select a service</option>
                        {serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date & Guest Count */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="eventDate"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Event Date
                      </label>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-ivory border border-brown-warm/20 text-charcoal focus:outline-none focus:border-brown transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guestCount"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Guest Count
                      </label>
                      <input
                        type="text"
                        id="guestCount"
                        name="guestCount"
                        value={formData.guestCount}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-ivory border border-brown-warm/20 text-charcoal placeholder-charcoal-light/40 focus:outline-none focus:border-brown transition-colors"
                        placeholder="Approximate number"
                      />
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label
                      htmlFor="location"
                      className="block text-sm font-medium text-charcoal mb-2"
                    >
                      Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-ivory border border-brown-warm/20 text-charcoal placeholder-charcoal-light/40 focus:outline-none focus:border-brown transition-colors"
                      placeholder="City or neighborhood"
                    />
                  </div>

                  {/* Notes */}
                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-sm font-medium text-charcoal mb-2"
                    >
                      Additional Notes
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={5}
                      value={formData.notes}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-ivory border border-brown-warm/20 text-charcoal placeholder-charcoal-light/40 focus:outline-none focus:border-brown transition-colors resize-none"
                      placeholder="Tell us about your occasion, dietary preferences, or anything else you'd like us to know."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full md:w-auto inline-flex items-center justify-center px-10 py-3.5 text-sm font-medium tracking-wide text-cream bg-charcoal hover:bg-brown transition-colors"
                  >
                    Send Inquiry
                  </button>

                  <p className="text-xs text-charcoal-light/60 mt-2">
                    You can also reach us directly at{" "}
                    <a
                      href="mailto:michefield7@gmail.com"
                      className="text-brown-warm hover:text-brown transition-colors"
                    >
                      michefield7@gmail.com
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
