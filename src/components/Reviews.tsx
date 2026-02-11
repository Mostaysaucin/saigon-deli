"use client";

import { useState } from "react";

interface Review {
  text: string;
  author: string;
  source: string;
}

const reviews: Review[] = [
  {
    text: "Prompt service and great authentic viet food. The pho met expectations and the grilled pork banh mi was spectacular.",
    author: "Verified Diner",
    source: "Google",
  },
  {
    text: "Upon visiting this restaurant, you will feel as though you have entered Vietnam, where authentic Vietnamese cuisine is served.",
    author: "Verified Diner",
    source: "Yelp",
  },
  {
    text: "Best Vietnamese Pho in Tampa bay! If not the best it's top 5 for sure.",
    author: "Verified Diner",
    source: "Google",
  },
  {
    text: "A staple in Tampa, if you're wanting some authentic and affordable Vietnamese food - this is it.",
    author: "Verified Diner",
    source: "Google",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className="w-5 h-5"
          fill={star <= Math.floor(rating) ? "var(--accent)" : star <= rating + 0.5 ? "var(--accent)" : "rgba(255,255,255,0.2)"}
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="section-padding" style={{ backgroundColor: "var(--secondary)" }}>
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <p className="font-body text-sm uppercase tracking-widest text-[var(--accent)] mb-2 text-center">
          What Tampa Says
        </p>
        <h2 className="font-heading text-4xl sm:text-5xl text-[var(--text-on-dark)] text-center mb-12">
          Loved by 2,900+ Diners
        </h2>

        {/* Rating Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 max-w-3xl mx-auto">
          <div className="text-center p-6 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
            <p className="font-heading text-4xl sm:text-5xl text-[var(--accent)] mb-2">4.6</p>
            <StarRating rating={4.6} />
            <p className="font-body text-sm text-[var(--text-on-dark)] opacity-70 mt-2">
              2,058 Google Reviews
            </p>
          </div>
          <div className="text-center p-6 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
            <p className="font-heading text-4xl sm:text-5xl text-[var(--accent)] mb-2">4.4</p>
            <StarRating rating={4.4} />
            <p className="font-body text-sm text-[var(--text-on-dark)] opacity-70 mt-2">
              860 Yelp Reviews
            </p>
          </div>
          <div className="text-center p-6 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
            <p className="font-heading text-4xl sm:text-5xl text-[var(--accent)] mb-2">4.54</p>
            <StarRating rating={4.5} />
            <p className="font-body text-sm text-[var(--text-on-dark)] opacity-70 mt-2">
              Composite Score
            </p>
          </div>
        </div>

        {/* Review Carousel */}
        <div className="relative max-w-3xl mx-auto">
          {/* Navigation Arrows */}
          <button
            onClick={prevReview}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-12 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-10"
            style={{ backgroundColor: "var(--primary)" }}
            aria-label="Previous review"
          >
            <svg className="w-5 h-5 text-[var(--text-on-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextReview}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-12 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-10"
            style={{ backgroundColor: "var(--primary)" }}
            aria-label="Next review"
          >
            <svg className="w-5 h-5 text-[var(--text-on-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Review Card */}
          <div className="text-center px-8 sm:px-16">
            <svg className="w-12 h-12 mx-auto mb-6 opacity-30" fill="var(--accent)" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
            </svg>
            <blockquote className="font-body text-xl sm:text-2xl text-[var(--text-on-dark)] leading-relaxed mb-6 italic">
              &ldquo;{reviews[activeIndex].text}&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <span className="font-body text-sm text-[var(--text-on-dark)] opacity-70">
                {reviews[activeIndex].author}
              </span>
              <span className="text-[var(--text-on-dark)] opacity-30">|</span>
              <span className="font-body text-sm text-[var(--accent)]">
                {reviews[activeIndex].source}
              </span>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                style={{
                  backgroundColor:
                    activeIndex === index
                      ? "var(--accent)"
                      : "rgba(255,255,255,0.2)",
                  transform: activeIndex === index ? "scale(1.4)" : "scale(1)",
                }}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Award Badge */}
        <div className="text-center mt-16">
          <div
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full"
            style={{ backgroundColor: "rgba(212, 168, 83, 0.1)", border: "1px solid rgba(212, 168, 83, 0.3)" }}
          >
            <svg className="w-5 h-5 text-[var(--accent)]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM14 11a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1z" />
            </svg>
            <span className="font-body text-sm font-medium text-[var(--accent)]">
              Best Vietnamese Restaurant &mdash; Tampa Bay Charity Register 2020-21
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}