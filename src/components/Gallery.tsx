import Image from "next/image";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=600&q=80",
    alt: "Steaming bowl of traditional Vietnamese pho with fresh herbs",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1576577445504-6af96477db52?w=600&q=80",
    alt: "Crispy Vietnamese banh mi sandwich with pickled vegetables",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1503764654157-72d979d9af2f?w=600&q=80",
    alt: "Fresh Vietnamese spring rolls with dipping sauce",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80",
    alt: "Vietnamese vermicelli noodle bowl with grilled pork",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80",
    alt: "Refreshing boba tea with tapioca pearls",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80",
    alt: "Vietnamese broken rice plate with grilled meats",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80",
    alt: "Vietnamese iced coffee with condensed milk",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    alt: "Fresh herbs and bean sprouts Vietnamese condiment plate",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    alt: "Vibrant Vietnamese food spread on a table",
    aspect: "aspect-[4/5]",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding" style={{ backgroundColor: "var(--background)" }}>
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <p className="font-body text-sm uppercase tracking-widest text-[var(--accent)] mb-2 text-center">
          A Taste of Saigon
        </p>
        <h2 className="font-heading text-4xl sm:text-5xl text-[var(--text-primary)] text-center mb-12">
          Fresh, Authentic, Unforgettable
        </h2>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="break-inside-avoid group relative overflow-hidden rounded-xl cursor-pointer"
            >
              <div className={`relative ${image.aspect} w-full`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[var(--secondary)] opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}