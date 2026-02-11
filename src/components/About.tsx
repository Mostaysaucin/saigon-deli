import Image from "next/image";

export default function About() {
  const stats = [
    { value: "4.5", label: "Google Rating", icon: "star" },
    { value: "2,900+", label: "Happy Reviews", icon: "heart" },
    { value: "2018", label: "Established", icon: "calendar" },
  ];

  return (
    <section id="about" className="section-padding" style={{ backgroundColor: "var(--background)" }}>
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <p className="font-body text-sm uppercase tracking-widest text-[var(--accent)] mb-2 text-center">
          Our Story
        </p>
        <h2 className="font-heading text-4xl sm:text-5xl text-[var(--text-primary)] text-center mb-16">
          A Taste of Home, Served with Pride
        </h2>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Text - 60% */}
          <div className="lg:col-span-3 space-y-6">
            <p className="font-body text-base text-[var(--text-secondary)] leading-relaxed">
              Saigon Deli was born from a simple dream: to bring the authentic flavors of Vietnam to the heart of Tampa. Founded in 2018 by a proud Vietnamese-American family, our counter-serve restaurant is a testament to resilience, heritage, and the belief that great food can bring a community together.
            </p>
            <p className="font-body text-base text-[var(--text-secondary)] leading-relaxed">
              As a women-owned and veteran-owned business, we carry the values of service, discipline, and unwavering dedication into everything we do — from the slow-simmered bone broth in our pho to the perfectly pickled daikon in every banh mi. Each dish is crafted with recipes passed down through generations, using the freshest ingredients we can source.
            </p>
            <p className="font-body text-base text-[var(--text-secondary)] leading-relaxed">
              With over 2,900 reviews and a loyal following that keeps coming back for more, we are humbled to have been recognized as the Best Vietnamese Restaurant by the Tampa Bay Charity Register in both 2020 and 2021. But the greatest reward is seeing our guests leave with full bellies and happy hearts — that is what keeps us cooking every single day.
            </p>
          </div>

          {/* Image - 40% */}
          <div className="lg:col-span-2 relative">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://s3-media0.fl.yelpcdn.com/bphoto/4FfzxfiFc6Fdcsdk40bjzw/o.jpg"
                alt="Saigon Deli Tampa packed with diners - always busy for a good reason"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            {/* Decorative accent */}
            <div
              className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl -z-10"
              style={{ backgroundColor: "var(--accent)", opacity: 0.2 }}
            />
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-8 rounded-xl shadow-sm border"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "rgba(212, 168, 83, 0.2)",
              }}
            >
              <p
                className="font-heading text-4xl sm:text-5xl mb-2"
                style={{ color: "var(--primary)" }}
              >
                {stat.value}
              </p>
              <p className="font-body text-sm uppercase tracking-wider text-[var(--text-secondary)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}