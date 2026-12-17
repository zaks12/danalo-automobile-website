import type { Vehicle } from '@/types/vehicle';

interface VehicleSpecificationsProps {
  vehicle: Vehicle;
}

export default function VehicleSpecifications({
  vehicle,
}: VehicleSpecificationsProps) {
  const details = [
    { label: 'Catalogue reference', value: vehicle.reference },
    { label: 'Photographs', value: `${vehicle.images.length} available` },
    { label: 'Price', value: 'On request' },
    { label: 'Availability', value: 'Please enquire' },
  ];

  return (
    <div className="rounded-lg border border-forest-900/10 bg-ivory-50 p-6">
      <h2 className="font-display text-lg font-semibold text-forest-950">
        Catalogue Details
      </h2>
      <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
        {details.map((detail) => (
          <div
            key={detail.label}
            className="flex items-center justify-between border-b border-forest-900/10 pb-2"
          >
            <dt className="text-sm text-forest-900/60">{detail.label}</dt>
            <dd className="text-right text-sm font-medium text-forest-950">
              {detail.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
