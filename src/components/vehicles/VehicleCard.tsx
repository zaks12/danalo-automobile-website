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
    <article className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition-all hover:shadow-lg hover:border-gray-300">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <Link to={`/cars/${vehicle.slug}`} aria-label={`View details for ${vehicle.make} ${vehicle.model} ${vehicle.year}`}>
          {imageError ? (
            <div className="flex h-full w-full items-center justify-center bg-gray-200">
              <span className="text-sm text-gray-400">Image unavailable</span>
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
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52A]"
        >
          <Heart
            className={`h-5 w-5 transition-colors ${
              favourited ? 'fill-red-500 text-red-500' : 'text-gray-600'
            }`}
          />
        </button>
        {vehicle.availability !== 'Available' && (
          <span className="absolute left-3 top-3 rounded bg-[#181818] px-2.5 py-1 text-xs font-semibold text-white">
            {vehicle.availability}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-[#D6A52A]">
            {vehicle.condition}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <Calendar className="h-3.5 w-3.5" />
            {vehicle.year}
          </span>
        </div>

        <h3 className="mt-2 text-lg font-bold text-[#181818]">
          <Link
            to={`/cars/${vehicle.slug}`}
            className="transition-colors hover:text-[#D6A52A]"
          >
            {vehicle.make} {vehicle.model}
          </Link>
        </h3>

        <p className="mt-1 text-xl font-bold text-[#181818]">
          {formatPrice(vehicle.price)}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <Gauge className="h-4 w-4 text-gray-400" />
            <dd>{formatMileage(vehicle.mileage)}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Settings2 className="h-4 w-4 text-gray-400" />
            <dd>{vehicle.transmission}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="h-4 w-4 text-gray-400" />
            <dd>{vehicle.fuelType}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Car className="h-4 w-4 text-gray-400" />
            <dd>{vehicle.type}</dd>
          </div>
        </dl>

        <div className="mt-5 border-t border-gray-100 pt-4">
          <Link
            to={`/cars/${vehicle.slug}`}
            className="inline-flex w-full items-center justify-center rounded-md bg-[#181818] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D6A52A]"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
