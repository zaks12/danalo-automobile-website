import { useParams, Link } from 'react-router-dom';
import { Phone, ArrowLeft, Check, Info } from 'lucide-react';
import { getVehicleBySlug, getRelatedVehicles } from '@/data/vehicleHelpers';
import { formatPrice, formatMileage, buildVehicleWhatsAppUrl } from '@/utils/format';
import { siteConfig } from '@/config/site';
import VehicleGallery from '@/components/vehicles/VehicleGallery';
import VehicleSpecifications from '@/components/vehicles/VehicleSpecifications';
import VehicleCard from '@/components/vehicles/VehicleCard';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import WhatsAppButton from '@/components/common/WhatsAppButton';
import NotFoundPage from '@/components/common/NotFoundPage';

export default function CarDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const vehicle = slug ? getVehicleBySlug(slug) : undefined;

  if (!vehicle) {
    return (
      <div>
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Cars', to: '/cars' },
              { label: 'Not Found' },
            ]}
          />
        </div>
        <NotFoundPage />
      </div>
    );
  }

  const relatedVehicles = getRelatedVehicles(vehicle);
  const whatsappUrl = buildVehicleWhatsAppUrl(vehicle);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Cars', to: '/cars' },
            { label: `${vehicle.make} ${vehicle.model}` },
          ]}
        />

        <Link
          to="/cars"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-[#D6A52A]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Inventory
        </Link>
        <p className="mb-6 rounded-md border border-[#E3B52A]/40 bg-[#FFFBEB] px-4 py-3 text-sm leading-relaxed text-[#5A4100]">
          {siteConfig.inventoryNotice}
        </p>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Gallery - 3 cols on desktop */}
          <div className="lg:col-span-3">
            <VehicleGallery vehicle={vehicle} />
          </div>

          {/* Info panel - 2 cols on desktop */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto space-y-4 lg:pr-1">
              <div className="rounded-lg border border-gray-200 bg-white p-6">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#F4E7C1] px-2.5 py-1 text-xs font-semibold text-[#D6A52A]">
                    {vehicle.condition}
                  </span>
                  {vehicle.availability !== 'Available' && (
                    <span className="rounded bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                      {vehicle.availability}
                    </span>
                  )}
                </div>

                <h1 className="mt-3 text-2xl font-bold text-[#181818] sm:text-3xl">
                  {vehicle.make} {vehicle.model}
                </h1>
                <p className="mt-1 text-sm text-gray-500">{vehicle.year}</p>

                <p className="mt-4 text-3xl font-bold text-[#181818]">
                  {formatPrice(vehicle.price)}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-gray-100 pt-5 text-sm">
                  <div>
                    <p className="text-gray-500">Mileage</p>
                    <p className="font-medium text-[#181818]">
                      {formatMileage(vehicle.mileage)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Transmission</p>
                    <p className="font-medium text-[#181818]">
                      {vehicle.transmission}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Fuel Type</p>
                    <p className="font-medium text-[#181818]">
                      {vehicle.fuelType}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Body Type</p>
                    <p className="font-medium text-[#181818]">
                      {vehicle.bodyType}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <WhatsAppButton
                    href={whatsappUrl}
                    label="Enquire on WhatsApp"
                    className="w-full"
                  />
                  <a
                    href={`tel:${siteConfig.contact.phone1}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-gray-300 px-6 py-3 text-sm font-semibold text-[#181818] transition-colors hover:bg-gray-50"
                  >
                    <Phone className="h-5 w-5" />
                    Call {siteConfig.contact.phone1}
                  </a>
                  <a
                    href={`tel:${siteConfig.contact.phone2}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-gray-300 px-6 py-3 text-sm font-semibold text-[#181818] transition-colors hover:bg-gray-50"
                  >
                    <Phone className="h-5 w-5" />
                    Call {siteConfig.contact.phone2}
                  </a>
                </div>
              </div>

              {/* Vehicle info summary */}
              <div className="rounded-lg border border-gray-200 bg-white p-6">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#181818]">
                  <Info className="h-4 w-4 text-[#D6A52A]" />
                  Vehicle Summary
                </h2>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Availability</dt>
                    <dd className="font-medium text-[#181818]">
                      {vehicle.availability}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Engine</dt>
                    <dd className="font-medium text-[#181818]">
                      {vehicle.engineCapacity}
                    </dd>
                  </div>
                  {vehicle.drivetrain && (
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Drivetrain</dt>
                      <dd className="font-medium text-[#181818]">
                        {vehicle.drivetrain}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Exterior</dt>
                    <dd className="font-medium text-[#181818]">
                      {vehicle.exteriorColor}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mt-8 rounded-lg border border-gray-200 bg-white p-6 lg:p-8">
          <h2 className="text-xl font-bold text-[#181818]">
            About This Vehicle
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600">
            {vehicle.description}
          </p>
        </div>

        {/* Key Features */}
        <div className="mt-8 rounded-lg border border-gray-200 bg-white p-6 lg:p-8">
          <h2 className="text-xl font-bold text-[#181818]">Key Features</h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {vehicle.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-sm text-gray-700"
              >
                <Check className="h-4 w-4 shrink-0 text-[#D6A52A]" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Specifications */}
        <div className="mt-8">
          <VehicleSpecifications vehicle={vehicle} />
        </div>

        {/* Related Vehicles */}
        {relatedVehicles.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-[#181818]">
              You May Also Like
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedVehicles.map((v) => (
                <VehicleCard key={v.id} vehicle={v} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile sticky enquiry bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white/95 p-3 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#181818]">
              {formatPrice(vehicle.price)}
            </p>
            <p className="truncate text-xs text-gray-500">
              {vehicle.make} {vehicle.model} {vehicle.year}
            </p>
          </div>
          <WhatsAppButton
            href={whatsappUrl}
            label="Enquire"
            className="shrink-0 px-4 py-2"
          />
        </div>
      </div>
      <div className="h-16 lg:hidden" aria-hidden="true" />
    </div>
  );
}
