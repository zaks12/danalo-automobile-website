import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Gauge, Fuel, Settings2, Calendar, Car } from 'lucide-react';
import type { Vehicle } from '@/types/vehicle';
import { formatPrice, formatMileage } from '@/utils/format';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const [favourited, setFavourited] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-forest-900/10 bg-ivory-50 transition-all hover:shadow-lg hover:border-forest-900/25">
      <div className="relative aspect-[4/3] overflow-hidden bg-ivory-300">
        <Link to={`/cars/${vehicle.slug}`} aria-label={`View details for ${vehicle.make} ${vehicle.model} ${vehicle.year}`}>
          {imageError ? (
            <div className="flex h-full w-full items-center justify-center bg-ivory-300">
              <span className="text-sm text-forest-900/50">Image unavailable</span>
            </div>
          ) : (
            <img
              src={vehicle.images[0]?.src}
              alt={vehicle.images[0]?.alt || `${vehicle.make} ${vehicle.model}`}
              loading="lazy"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </Link>
        <button
          type="button"
          onClick={() => setFavourited((prev) => !prev)}
          aria-label={favourited ? 'Remove from favourites' : 'Add to favourites'}
          aria-pressed={favourited}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ivory-50/90 shadow-sm backdrop-blur transition-colors hover:bg-ivory-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500"
        >
          <Heart
            className={`h-5 w-5 transition-colors ${
              favourited ? 'fill-red-500 text-red-500' : 'text-gray-600'
            }`}
          />
        </button>
        {vehicle.availability !== 'Available' && (
          <span className="absolute left-3 top-3 rounded bg-forest-950 px-2.5 py-1 text-xs font-semibold text-ivory-100">
            {vehicle.availability}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-bronze-600">
            {vehicle.condition}
          </span>
          <span className="flex items-center gap-1 text-xs text-forest-900/60">
            <Calendar className="h-3.5 w-3.5" />
            {vehicle.year}
          </span>
        </div>

        <h3 className="mt-2 font-display text-lg font-semibold text-forest-950">
          <Link
            to={`/cars/${vehicle.slug}`}
            className="transition-colors hover:text-bronze-600"
          >
            {vehicle.make} {vehicle.model}
          </Link>
        </h3>

        <p className="mt-1 font-display text-xl font-semibold text-forest-950">
          {formatPrice(vehicle.price)}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-y-2 text-sm text-forest-900/70">
          <div className="flex items-center gap-1.5">
            <Gauge className="h-4 w-4 text-forest-900/40" />
            <dd>{formatMileage(vehicle.mileage)}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Settings2 className="h-4 w-4 text-forest-900/40" />
            <dd>{vehicle.transmission}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="h-4 w-4 text-forest-900/40" />
            <dd>{vehicle.fuelType}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Car className="h-4 w-4 text-forest-900/40" />
            <dd>{vehicle.type}</dd>
          </div>
        </dl>

        <div className="mt-5 border-t border-forest-900/10 pt-4">
          <Link
            to={`/cars/${vehicle.slug}`}
            className="inline-flex w-full items-center justify-center rounded-md bg-forest-800 px-4 py-2.5 text-sm font-semibold text-ivory-100 transition-colors hover:bg-bronze-500 hover:text-ivory-50"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
