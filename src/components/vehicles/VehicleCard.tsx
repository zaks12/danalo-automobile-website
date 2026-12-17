import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Vehicle } from '@/types/vehicle';
import { buildVehicleWhatsAppUrl } from '@/utils/format';
import WhatsAppButton from '@/components/common/WhatsAppButton';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-forest-900/10 bg-ivory-50 transition-all hover:border-forest-900/25 hover:shadow-lg">
      <Link
        to={`/cars/${vehicle.slug}`}
        aria-label={`View details for ${vehicle.reference}`}
        className="relative aspect-[4/3] overflow-hidden bg-ivory-300"
      >
        <img
          src={vehicle.images[0]?.src}
          alt={vehicle.images[0]?.alt || `${vehicle.reference} photograph`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded bg-forest-950/90 px-2.5 py-1 text-xs font-semibold text-ivory-100">
          {vehicle.reference}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-600">
              Catalogue reference
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-forest-950">
              {vehicle.reference}
            </h3>
          </div>
          <Link
            to={`/cars/${vehicle.slug}`}
            aria-label={`View details for ${vehicle.reference}`}
            className="rounded-full border border-forest-900/15 p-2 text-forest-800 transition-colors hover:border-bronze-500 hover:text-bronze-600"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <p className="mt-4 font-display text-xl font-semibold text-forest-950">
          Price on Request
        </p>

        <div className="mt-auto border-t border-forest-900/10 pt-4">
          <WhatsAppButton
            href={buildVehicleWhatsAppUrl(vehicle)}
            label="Enquire on WhatsApp"
            className="w-full"
          />
        </div>
      </div>
    </article>
  );
}
