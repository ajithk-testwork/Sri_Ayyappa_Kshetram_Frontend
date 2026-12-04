
import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Images, Maximize2 } from "lucide-react";

type GalleryCategory = "All" | "Temple" | "Festivals" | "Devotion";

interface GalleryImage {
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "All">;
}

const galleryImages: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1604608672516-8d1c4b7f8c6a?w=1000&auto=format&fit=crop&q=85",
    alt: "Traditional temple worship",
    category: "Temple",
  },
  {
    src: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1000&auto=format&fit=crop&q=85",
    alt: "Devotional musical gathering",
    category: "Devotion",
  },
  {
    src: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=1000&auto=format&fit=crop&q=85",
    alt: "Traditional Indian temple architecture",
    category: "Temple",
  },
  {
    src: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1000&auto=format&fit=crop&q=85",
    alt: "Indian cultural celebration",
    category: "Festivals",
  },
  {
    src: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1000&auto=format&fit=crop&q=85",
    alt: "Indian sacred architecture",
    category: "Temple",
  },
  {
    src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1000&auto=format&fit=crop&q=85",
    alt: "Traditional cultural gathering",
    category: "Festivals",
  },
];

const categories: GalleryCategory[] = [
  "All",
  "Temple",
  "Festivals",
  "Devotion",
];

export function TempleGallerySection() {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredImages = galleryImages.filter(
    (image) =>
      activeCategory === "All" || image.category === activeCategory
  );

  const selectedImage =
    selectedIndex !== null ? filteredImages[selectedIndex] : null;

  const showPrevious = () => {
    if (selectedIndex === null) return;

    setSelectedIndex(
      (selectedIndex - 1 + filteredImages.length) % filteredImages.length
    );
  };

  const showNext = () => {
    if (selectedIndex === null) return;

    setSelectedIndex((selectedIndex + 1) % filteredImages.length);
  };

  return (
    <section className="relative overflow-hidden bg-[#F8F3E9] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C99A36]/40 bg-[#C99A36]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8A641C]">
            <Images size={14} />
            Moments of Devotion
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold text-[#39080D] md:text-5xl">
            Temple Gallery
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#665D52] md:text-base">
            A visual collection celebrating temple traditions,
            sacred architecture and devotional moments.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#C99A36]" />
        </div>

        {/* Category filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setSelectedIndex(null);
              }}
              className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition-all ${
                activeCategory === category
                  ? "border-[#681018] bg-[#681018] text-[#F8F3E9]"
                  : "border-[#C99A36]/40 bg-white text-[#681018] hover:border-[#681018]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`group relative overflow-hidden rounded-2xl bg-[#E6DCC8] text-left ${
                index === 0 ? "sm:row-span-2 sm:min-h-[480px]" : "h-64"
              }`}
              aria-label={`View ${image.alt}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#39080D]/75 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-100" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E9B949]">
                    {image.category}
                  </span>
                  <p className="mt-1 font-serif text-lg font-bold text-white">
                    {image.alt}
                  </p>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-[#39080D]/60 text-white opacity-0 transition-all group-hover:opacity-100">
                  <Maximize2 size={17} />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Gallery note */}
        <p className="mt-8 text-center text-xs leading-6 text-[#817466]">
          Illustrative online photographs. Replace with actual temple
          photographs for an authentic temple gallery.
        </p>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close gallery"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous image"
            className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:left-8"
          >
            <ChevronLeft size={26} />
          </button>

          <div
            className="flex max-h-[85vh] max-w-5xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-[75vh] max-w-full rounded-xl object-contain"
            />

            <p className="mt-5 text-center font-serif text-lg text-white">
              {selectedImage.alt}
            </p>

            <p className="mt-2 text-xs text-white/60">
              {selectedIndex! + 1} / {filteredImages.length}
            </p>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:right-8"
          >
            <ChevronRight size={26} />
          </button>
        </div>
      )}
    </section>
  );
}
