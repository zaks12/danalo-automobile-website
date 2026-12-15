import type { Vehicle } from '@/types/vehicle';
import { formatMileage } from '@/utils/format';

interface VehicleSpecificationsProps {
  vehicle: Vehicle;
}

export default function VehicleSpecifications({
  vehicle,
}: VehicleSpecificationsProps) {
  const specs: { label: string; value: string }[] = [
    { label: 'Make', value: vehicle.make },
    { label: 'Model', value: vehicle.model },
    { label: 'Year', value: String(vehicle.year) },
    { label: 'Mileage', value: formatMileage(vehicle.mileage) },
    { label: 'Transmission', value: vehicle.transmission },
    { label: 'Fuel Type', value: vehicle.fuelType },
    { label: 'Engine Capacity', value: vehicle.engineCapacity },
    { label: 'Body Type', value: vehicle.bodyType },
    { label: 'Exterior Colour', value: vehicle.exteriorColor },
    { label: 'Interior Colour', value: vehicle.interiorColor },
    { label: 'Condition', value: vehicle.condition },
  ];

  if (vehicle.drivetrain) {
    specs.push({ label: 'Drivetrain', value: vehicle.drivetrain });
  }

  return (
    <div className="rounded-lg border border-forest-900/10 bg-ivory-50 p-6">
      <h2 className="font-display text-lg font-semibold text-forest-950">Specifications</h2>
      <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="flex items-center justify-between border-b border-forest-900/10 pb-2"
          >
            <dt className="text-sm text-forest-900/60">{spec.label}</dt>
            <dd className="text-sm font-medium text-forest-950">
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
