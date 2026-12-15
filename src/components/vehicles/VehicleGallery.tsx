import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Vehicle } from '@/types/vehicle';

interface VehicleGalleryProps {
  vehicle: Vehicle;
}

export default function VehicleGallery({ vehicle }: VehicleGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const images = vehicle.images;
  const current = images[activeIndex];

  useEffect(() => {
    setActiveIndex(0);
    setImageError(false);
  }, [vehicle.id]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const goNext = () =>
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="relative aspect-[16/10] bg-gray-100">
        {imageError ? (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-sm text-gray-400">Image unavailable</span>
          </div>
        ) : (
          <img
            src={current?.src}
            alt={current?.alt || `${vehicle.make} ${vehicle.model}`}
            className="h-full w-full object-cover"
            onError={() => setImageError(true)}
          />
        )}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52A]"
            >
              <ChevronLeft className="h-5 w-5 text-[#101214]" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52A]"
            >
              <ChevronRight className="h-5 w-5 text-[#101214]" />
            </button>
            <span className="absolute bottom-3 right-3 rounded bg-[#101010]/80 px-2.5 py-1 text-xs font-medium text-white">
              {activeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 p-3">
          {images.map((img, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                setActiveIndex(index);
                setImageError(false);
              }}
              aria-label={`View image ${index + 1}`}
              aria-current={index === activeIndex}
              className={`relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-md border-2 transition-colors sm:w-24 ${
                index === activeIndex
                  ? 'border-[#D6A52A]'
                  : 'border-transparent hover:border-gray-300'
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
