"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=1920&q=80"
        alt="Vietnamese pho soup with fresh herbs and spices"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: "var(--hero-overlay)" }} />

      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto section-padding">
        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-body font-medium border border-[var(--accent)] text-[var(--accent)]">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Women-Owned
          </span>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-body font-medium border border-[var(--accent)] text-[var(--accent)]">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            Veteran-Owned
          </span>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-body font-medium border border-[var(--accent)] text-[var(--accent)]">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM14 11a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1z" />
            </svg>
            Best Vietnamese Restaurant Tampa Bay 2020-21
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-heading text-5xl sm:text-6xl text-[var(--text-on-dark)] mb-6 leading-tight">
          Authentic Vietnamese Delights in Tampa
        </h1>

        {/* Subheadline */}
        <p className="font-body text-lg sm:text-xl text-[var(--text-on-dark)] opacity-90 max-w-2xl mx-auto mb-10">
          Counter-serve favorites from steaming pho to crispy banh mi — loved by thousands since 2018
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#menu"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg text-lg font-body font-medium transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--secondary)",
            }}
          >
            View Our Menu
          </a>
          <a
            href="https://order.online/en/store/SaigonDeli-28063181"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg text-lg font-body font-medium border-2 transition-all duration-300 hover:scale-105"
            style={{
              borderColor: "var(--text-on-dark)",
              color: "var(--text-on-dark)",
            }}
          >
            Order Now
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-[var(--text-on-dark)] opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}