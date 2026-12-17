import { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, Search as SearchIcon, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { vehicles } from '@/data/vehicles';
import VehicleFilters from '@/components/vehicles/VehicleFilters';
import {
  initialFilters,
  type FilterState,
} from '@/components/vehicles/vehicleFilterTypes';
import VehicleGrid from '@/components/vehicles/VehicleGrid';
import EmptyState from '@/components/common/EmptyState';

export default function CarsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setFilters({ search: searchParams.get('search') || '' });
  }, [searchParams]);

  const updateFilters = (nextFilters: FilterState) => {
    setFilters(nextFilters);
    const params = new URLSearchParams();
    if (nextFilters.search) params.set('search', nextFilters.search);
    setSearchParams(params, { replace: true });
  };

  const filteredVehicles = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    if (!query) return vehicles;
    return vehicles.filter((vehicle) =>
      vehicle.reference.toLowerCase().includes(query)
    );
  }, [filters.search]);

  return (
    <div className="min-h-screen bg-ivory-200">
      <div className="border-b border-forest-900/10 bg-ivory-100">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-forest-950 sm:text-4xl">
            Explore Our Inventory
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-forest-900/70">
            Browse the current Dan&apos;alo catalogue and enquire directly about any reference.
          </p>
          <p className="mt-4 max-w-3xl rounded-md border border-bronze-300 bg-bronze-50 px-4 py-3 text-sm leading-relaxed text-bronze-800">
            Vehicle references and photographs are shown while confirmed inventory details are being prepared.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-md flex-1">
            <SearchIcon className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-forest-900/40" />
            <input
              type="search"
              value={filters.search}
              onChange={(event) => updateFilters({ search: event.target.value })}
              placeholder="Search Vehicle #001"
              aria-label="Search vehicle references"
              className="w-full rounded-md border border-forest-900/20 bg-ivory-50 py-2.5 pl-10 pr-3 text-sm text-forest-950 focus:border-bronze-500 focus:outline-none focus:ring-1 focus:ring-bronze-500"
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-forest-900/20 bg-ivory-50 px-4 py-2.5 text-sm font-medium text-forest-900 transition-colors hover:bg-ivory-100 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Search options
          </button>
        </div>

        <p className="mb-4 text-sm text-forest-900/70" aria-live="polite">
          {filteredVehicles.length} {filteredVehicles.length === 1 ? 'vehicle' : 'vehicles'} available
        </p>

        {filters.search && (
          <div className="mb-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => updateFilters(initialFilters)}
              className="inline-flex items-center gap-1.5 rounded-full border border-forest-900/20 bg-ivory-50 px-3 py-1.5 text-xs font-medium text-forest-900 transition-colors hover:bg-ivory-100"
            >
              {filters.search}
              <X className="h-3 w-3 text-forest-900/40" />
            </button>
          </div>
        )}

        <div className="flex gap-8">
          <VehicleFilters
            filters={filters}
            onChange={updateFilters}
            onClear={() => updateFilters(initialFilters)}
            mobileOpen={mobileFiltersOpen}
            onMobileClose={() => setMobileFiltersOpen(false)}
          />
          <div className="min-w-0 flex-1">
            {filteredVehicles.length > 0 ? (
              <VehicleGrid vehicles={filteredVehicles} />
            ) : (
              <EmptyState
                title="No vehicle references found"
                message="Try another reference or clear the search to view the full catalogue."
                actionLabel="View All Vehicles"
                onAction={() => updateFilters(initialFilters)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
