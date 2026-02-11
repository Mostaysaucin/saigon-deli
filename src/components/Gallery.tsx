import Image from "next/image";

const galleryImages = [
  {
    src: "https://s3-media0.fl.yelpcdn.com/bphoto/hvPSItnd9hlcHBfuXQ8d0Q/o.jpg",
    alt: "PHO Special at Saigon Deli Tampa - rich beef broth with tender meats",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://s3-media0.fl.yelpcdn.com/bphoto/SY_fhgR7iaVegqo_ClmX9A/o.jpg",
    alt: "Grilled pork banh mi sandwich at Saigon Deli",
    aspect: "aspect-square",
  },
  {
    src: "https://s3-media0.fl.yelpcdn.com/bphoto/8tw4A2G2Dt1heIX5ablF4g/o.jpg",
    alt: "Fresh pork spring rolls at Saigon Deli Tampa",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://s3-media0.fl.yelpcdn.com/bphoto/jHWrLS9rbVGukzfYaqVhRw/o.jpg",
    alt: "Grilled Pork Vermicelli Noodle Bowl at Saigon Deli Tampa",
    aspect: "aspect-square",
  },
  {
    src: "https://s3-media0.fl.yelpcdn.com/bphoto/noKvWJI3Yqq0tu8x8lcdAA/o.jpg",
    alt: "Coconut bubble tea with tapioca pearls at Saigon Deli",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://s3-media0.fl.yelpcdn.com/bphoto/le5MV0f1afz6jPfUQ3p7Dw/o.jpg",
    alt: "Com Suon Dac Biet - special rice plate at Saigon Deli",
    aspect: "aspect-square",
  },
  {
    src: "https://s3-media0.fl.yelpcdn.com/bphoto/yBkNLQIXbKQzo3ONl8rQIg/o.jpg",
    alt: "Vietnamese iced coffee with condensed milk at Saigon Deli",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://s3-media0.fl.yelpcdn.com/bphoto/M9jdhAUHdOmZwo2nLuxpRw/o.jpg",
    alt: "Bun Bo Hue spicy noodle soup at Saigon Deli Tampa",
    aspect: "aspect-square",
  },
  {
    src: "https://s3-media0.fl.yelpcdn.com/bphoto/2hbfTxrKVPnqobr5vTBpbQ/o.jpg",
    alt: "Combo banh mi paired with seafood pho at Saigon Deli",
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