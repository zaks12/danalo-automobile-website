import { X, SlidersHorizontal } from 'lucide-react';
import type { FilterState } from '@/components/vehicles/vehicleFilterTypes';

interface VehicleFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onClear: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const inputClass =
  'w-full rounded-md border border-forest-900/20 bg-ivory-50 px-3 py-2 text-sm text-forest-950 focus:border-bronze-500 focus:outline-none focus:ring-1 focus:ring-bronze-500';

export default function VehicleFilters({
  filters,
  onChange,
  onClear,
  mobileOpen,
  onMobileClose,
}: VehicleFiltersProps) {
  const filterContent = (
    <div>
      <label
        htmlFor="vehicle-reference-filter"
        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest-900/60"
      >
        Vehicle reference
      </label>
      <input
        id="vehicle-reference-filter"
        type="search"
        value={filters.search}
        onChange={(event) => onChange({ search: event.target.value })}
        placeholder="Search Vehicle #001"
        className={inputClass}
      />
      {filters.search && (
        <button
          type="button"
          onClick={onClear}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-bronze-600 hover:text-bronze-500"
        >
          <X className="h-4 w-4" />
          Clear search
        </button>
      )}
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-24 rounded-lg border border-forest-900/10 bg-ivory-50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-forest-950">
            <SlidersHorizontal className="h-4 w-4" />
            Find a reference
          </h2>
          {filterContent}
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-forest-950/50"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          <div className="absolute left-0 top-0 h-full w-80 max-w-[85vw] overflow-y-auto bg-ivory-50 p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-semibold text-forest-950">
                <SlidersHorizontal className="h-4 w-4" />
                Find a reference
              </h2>
              <button
                type="button"
                onClick={onMobileClose}
                aria-label="Close filters"
                className="rounded-md p-1.5 text-forest-900/60 hover:bg-ivory-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterContent}
          </div>
        </div>
      )}
    </>
  );
}
