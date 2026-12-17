import { useParams, Link } from 'react-router-dom';
import { Phone, ArrowLeft, Info } from 'lucide-react';
import { getVehicleBySlug, getRelatedVehicles } from '@/data/vehicleHelpers';
import { buildVehicleWhatsAppUrl } from '@/utils/format';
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
    <div className="min-h-screen bg-ivory-200">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Cars', to: '/cars' },
            { label: vehicle.reference },
          ]}
        />

        <Link
          to="/cars"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-forest-900/70 transition-colors hover:text-bronze-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Inventory
        </Link>
        <p className="mb-6 rounded-md border border-bronze-300 bg-bronze-50 px-4 py-3 text-sm leading-relaxed text-bronze-800">
          Confirmed vehicle information will be added after the current catalogue is reviewed.
        </p>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <VehicleGallery vehicle={vehicle} />
          </div>

          <div className="lg:col-span-2">
            <div className="space-y-4 lg:sticky lg:top-24">
              <div className="rounded-lg border border-forest-900/10 bg-ivory-50 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-600">
                  Catalogue reference
                </p>
                <h1 className="mt-3 font-display text-3xl font-semibold text-forest-950">
                  {vehicle.reference}
                </h1>
                <p className="mt-4 font-display text-3xl font-semibold text-forest-950">
                  Price on Request
                </p>
                <div className="mt-5 border-t border-forest-900/10 pt-5">
                  <p className="flex items-center gap-2 text-sm text-forest-900/70">
                    <Info className="h-4 w-4 text-bronze-600" />
                    {vehicle.images.length} catalogue photograph{vehicle.images.length === 1 ? '' : 's'}
                  </p>
                </div>
                <div className="mt-6 space-y-3">
                  <WhatsAppButton
                    href={whatsappUrl}
                    label="Enquire on WhatsApp"
                    className="w-full"
                  />
                  <a
                    href={`tel:${siteConfig.contact.whatsapp}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-forest-900/20 px-6 py-3 text-sm font-semibold text-forest-950 transition-colors hover:bg-ivory-100"
                  >
                    <Phone className="h-5 w-5" />
                    Call {siteConfig.contact.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="rounded-lg border border-forest-900/10 bg-ivory-50 p-6">
                <h2 className="font-display text-xl font-semibold text-forest-950">
                  About This Listing
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-forest-900/70">
                  {vehicle.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <VehicleSpecifications vehicle={vehicle} />
        </div>

        {relatedVehicles.length > 0 && (
          <div className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-forest-950">
              Explore More References
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedVehicles.map((relatedVehicle) => (
                <VehicleCard key={relatedVehicle.id} vehicle={relatedVehicle} />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-forest-900/10 bg-ivory-50/95 p-3 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-semibold text-forest-950">
              {vehicle.reference}
            </p>
            <p className="truncate text-xs text-forest-900/60">Price on Request</p>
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
