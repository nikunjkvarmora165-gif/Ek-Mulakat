import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/cafeData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

type GalleryFilter = 'all' | 'ambience' | 'dates' | 'coffee';

const GALLERY_FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'ambience', label: 'Ambience' },
  { id: 'dates', label: 'Date Setup' },
  { id: 'coffee', label: 'Coffee Craft' },
];

function matchesFilter(category: string, filter: GalleryFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'ambience') return category === 'Ambience';
  if (filter === 'dates') return category === 'Date Setup';
  if (filter === 'coffee') return category === 'Coffee Craft';
  return true;
}

export function AmbienceGallery() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(
    () => GALLERY_PHOTOS.filter((photo) => matchesFilter(photo.category, activeFilter)),
    [activeFilter]
  );

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  const openPhotoById = (photoId: string) => {
    const idx = GALLERY_PHOTOS.findIndex((p) => p.id === photoId);
    setActiveIndex(idx >= 0 ? idx : 0);
  };

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  };

  return (
    <section
      id="gallery"
      className="cafe-paper-grain bg-[#faf8f4] py-20 md:py-28 border-b border-[#e5ddd1] overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal variant="slide-left" className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#A66E58] uppercase mb-3">
              INSIDE MULAKĀTE
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.18] text-[#29251f]">
              Moments &amp; <em className="italic text-[#A66E58]">Ambience.</em>
            </h2>
            <p className="mt-3 text-base text-[#5f5850]">
              A quiet look inside our space, table settings, and coffee bar. Tap
              any photo to view full screen.
            </p>
          </Reveal>

          <Reveal variant="slide-right" delay={80}>
            <div
              role="tablist"
              aria-label="Filter gallery photos"
              className="inline-flex flex-wrap items-center gap-1 bg-[#f0ebe3] p-1"
            >
              {GALLERY_FILTERS.map((filter) => {
                const active = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-3 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#faf8f4] text-[#29251f] shadow-sm'
                        : 'text-[#5f5850] hover:text-[#29251f]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Zero-orphan 6-photo editorial mosaic: Row 1 (7+5) & Row 2 (3+3+3+3) */}
        <div
          key={activeFilter}
          className={`mt-12 grid gap-4 md:gap-5 ${
            activeFilter === 'all'
              ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-12'
              : visiblePhotos.length === 1
              ? 'grid-cols-1 max-w-2xl'
              : visiblePhotos.length === 2
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visiblePhotos.map((photo, index) => {
            const colSpanClass =
              activeFilter !== 'all'
                ? ''
                : index === 0
                ? 'sm:col-span-2 md:col-span-7'
                : index === 1
                ? 'sm:col-span-2 md:col-span-5'
                : 'md:col-span-3';

            const heightClass =
              activeFilter !== 'all'
                ? 'aspect-[4/3]'
                : index < 2
                ? 'aspect-[16/10] md:h-[360px] md:aspect-auto'
                : 'aspect-[4/3]';

            return (
              <div
                key={photo.id}
                style={{ animationDelay: `${Math.min(index * 55, 330)}ms` }}
                className={`menu-ledger-item ${colSpanClass}`}
              >
                <button
                  type="button"
                  onClick={() => openPhotoById(photo.id)}
                  aria-label={`Open photo: ${photo.caption}`}
                  className={`group relative block w-full overflow-hidden bg-[#f0ebe3] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${heightClass}`}
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackLabel={photo.category}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                  />
                  {/* Subtle resting bottom gradient + lifted hover caption */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#29251f]/75 via-[#29251f]/10 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-95" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1 p-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
                    <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#d3a28c]">
                      {photo.category}
                    </p>
                    <p className="mt-0.5 font-serif text-sm text-[#faf8f4] md:text-[15px] line-clamp-1">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        <Reveal variant="fade-in" delay={200} className="mt-8 flex items-center justify-between border-t border-[#e5ddd1] pt-6">
          <p className="text-xs text-[#6e675f] tabular-nums">
            Showing {visiblePhotos.length} of {GALLERY_PHOTOS.length} moments
          </p>
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="text-xs font-medium text-[#a66e58] hover:text-[#80513f] underline underline-offset-4 transition-colors cursor-pointer"
          >
            Open slideshow viewer ↗
          </button>
        </Reveal>
      </div>

      {/* Full-screen accessible Lightbox with thumbnail strip */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ambience photo gallery viewer"
          className="backdrop-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#29251f]/95 backdrop-blur-md p-4 md:p-8"
        >
          <div
            className="absolute inset-0"
            onClick={() => setActiveIndex(null)}
            aria-hidden="true"
          />

          <div className="lightbox-zoom-in relative z-10 flex w-full max-w-4xl flex-col items-center">
            <div className="mb-3 flex w-full items-center justify-between text-[#f8f3eb]">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#d3a28c] tabular-nums">
                {activePhoto.category} · {activeIndex + 1} / {GALLERY_PHOTOS.length}
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo viewer"
                className="inline-flex h-10 w-10 items-center justify-center text-[#f8f3eb] transition-colors hover:text-[#d3a28c] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative w-full overflow-hidden bg-[#1e1b16] shadow-2xl">
              <SafeImage
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.category}
                loading="eager"
                className="menu-ledger-item max-h-[64vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-[#29251f]/75 text-[#faf8f4] transition-all duration-200 hover:bg-[#A66E58] hover:scale-105 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-[#29251f]/75 text-[#faf8f4] transition-all duration-200 hover:bg-[#A66E58] hover:scale-105 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-center font-serif text-base text-[#f8f3eb] md:text-lg italic">
              {activePhoto.caption}
            </p>

            {/* Interactive thumbnail strip */}
            <div className="mt-4 flex max-w-full items-center gap-2 overflow-x-auto pb-1">
              {GALLERY_PHOTOS.map((thumb, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View photo ${idx + 1}: ${thumb.category}`}
                    className={`relative h-12 w-16 shrink-0 overflow-hidden transition-all duration-200 cursor-pointer ${
                      isCurrent
                        ? 'ring-2 ring-[#d3a28c] opacity-100 scale-105'
                        : 'opacity-45 hover:opacity-85'
                    }`}
                  >
                    <SafeImage
                      src={thumb.src}
                      alt=""
                      fallbackLabel={thumb.category}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
