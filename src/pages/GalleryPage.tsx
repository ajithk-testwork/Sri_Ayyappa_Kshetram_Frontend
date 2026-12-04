import { useMemo, useState } from 'react';
import { GALLERY_PHOTOS, GalleryPhoto, TEMPLE_IMAGES } from '../data/templeData';
import { SacredImage } from '../components/SacredImage';
import { GalleryLightbox } from '../components/GalleryLightbox';

const GALLERY_CATEGORIES = [
  'all',
  'Temple Architecture',
  'Lord Ayyappan',
  'Kodimaram',
  'Poojas',
  'Mandala Pooja',
  'Thiru Uthsavam',
  'Annadhanam',
] as const;

type GalleryCategoryFilter = (typeof GALLERY_CATEGORIES)[number];

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos: GalleryPhoto[] = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const handleSelectCategory = (cat: GalleryCategoryFilter) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full -mt-16 pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url('${TEMPLE_IMAGES.galleryHero}')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-surface" />
        <div className="relative max-w-7xl mx-auto px-margin">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-space-sm bg-secondary-container/90 text-on-secondary-container px-space-md py-space-xs rounded-lg mb-space-md shadow-sm">
              <span className="material-symbols-outlined icon-filled text-[16px]">
                photo_library
              </span>
              <span className="font-label-md uppercase">Temple Archive • Est. 1973</span>
            </div>
            <h1 className="font-display-lg text-on-primary mb-space-sm">Sacred Moments</h1>
            <p className="font-body-lg text-inverse-on-surface max-w-2xl mb-space-lg">
              A visual chronicle of devotion, traditional Kerala temple architecture, and timeless
              festivals at Sri Ayyappa Kshetram, K.K. Nagar.
            </p>
            <div className="flex flex-wrap items-center gap-space-lg pt-space-sm">
              <div className="flex items-center gap-space-sm text-secondary-fixed">
                <span className="material-symbols-outlined text-[20px]">temple_hindu</span>
                <span className="font-label-lg tabular-nums">8 Curated Collections</span>
              </div>
              <span className="text-secondary-fixed-dim/60">•</span>
              <div className="flex items-center gap-space-sm text-secondary-fixed">
                <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
                <span className="font-label-lg tabular-nums">50+ Years of Heritage</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brass Lamp Divider */}
      <div className="max-w-7xl mx-auto px-margin w-full -mt-4 mb-space-lg relative z-10">
        <div className="flex items-center justify-center gap-space-md">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-secondary-fixed-dim/60 to-secondary-fixed-dim" />
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-secondary shadow-sm">
            <svg
              aria-hidden="true"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 3c1.5 2 2.5 3.5 2.5 5a2.5 2.5 0 0 1-5 0c0-1.5 1-3 2.5-5z"
                fill="currentColor"
                opacity="0.25"
              />
              <path d="M12 3c1.5 2 2.5 3.5 2.5 5a2.5 2.5 0 0 1-5 0c0-1.5 1-3 2.5-5z" />
              <path d="M7 11h10l-1.5 3h-7L7 11z" />
              <path d="M12 14v5" />
              <path d="M8 19h8" />
              <path d="M6 21h12" />
            </svg>
          </div>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-secondary-fixed-dim/60 to-secondary-fixed-dim" />
        </div>
      </div>

      {/* Category Filter Tabs & Masonry Grid */}
      <section className="max-w-7xl mx-auto px-margin w-full pb-space-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-xl">
          <div
            aria-label="Gallery Categories"
            className="flex flex-wrap items-center gap-space-sm"
            role="tablist"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(category)}
                  className={`font-label-lg px-space-md py-space-sm rounded-lg transition-all cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {category === 'all' ? 'All' : category}
                </button>
              );
            })}
          </div>
          <div className="shrink-0 flex items-center gap-space-xs text-on-surface-variant bg-surface-container-low px-space-md py-space-xs rounded-lg">
            <span className="material-symbols-outlined text-[18px] text-secondary">
              filter_vintage
            </span>
            <span className="font-body-sm tabular-nums">
              Showing <strong className="text-primary">{visiblePhotos.length}</strong>{' '}
              {visiblePhotos.length === 1 ? 'moment' : 'moments'}
            </span>
          </div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-space-lg space-y-space-lg">
          {visiblePhotos.map((photo, index) => (
            <article
              key={photo.id}
              className="break-inside-avoid group relative rounded-xl overflow-hidden bg-surface-container-low shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="w-full text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                aria-label={`Open full view for ${photo.title}`}
              >
                <div className="relative overflow-hidden">
                  <SacredImage
                    src={photo.imageUrl}
                    alt={photo.alt}
                    className={`w-full ${photo.heightClass} object-cover group-hover:scale-105 transition-transform duration-500`}
                    fallbackTitle={photo.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/35 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-space-lg">
                    <span className="inline-block w-fit bg-secondary-container text-on-secondary-container font-label-md uppercase px-space-sm py-space-xs rounded-lg mb-space-xs">
                      {photo.category}
                    </span>
                    <h2 className="font-headline-sm text-on-primary">{photo.title}</h2>
                    <p className="font-body-sm text-inverse-on-surface line-clamp-2 mt-space-xs">
                      {photo.description}
                    </p>
                  </div>
                </div>
                <div className="h-1 w-full bg-gradient-to-r from-secondary-fixed-dim via-secondary-container to-secondary-fixed-dim" />
              </button>
            </article>
          ))}
        </div>
      </section>

      <GalleryLightbox
        photos={visiblePhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
