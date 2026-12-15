import { X, SlidersHorizontal } from 'lucide-react';
import {
  getAllMakes,
  getAllModels,
  getModelsForMake,
  getVehicleTypes,
  getTransmissions,
  getFuelTypes,
  getConditions,
  getPriceRange,
  getYearRange,
} from '@/data/vehicleHelpers';

export interface FilterState {
  search: string;
  make: string;
  model: string;
  minPrice: string;
  maxPrice: string;
  minYear: string;
  maxYear: string;
  type: string;
  transmission: string;
  fuelType: string;
  condition: string;
  maxMileage: string;
}

export const initialFilters: FilterState = {
  search: '',
  make: '',
  model: '',
  minPrice: '',
  maxPrice: '',
  minYear: '',
  maxYear: '',
  type: '',
  transmission: '',
  fuelType: '',
  condition: '',
  maxMileage: '',
};

interface VehicleFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onClear: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const labelClass =
  'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500';
const inputClass =
  'w-full rounded-md border border-forest-900/20 bg-ivory-50 px-3 py-2 text-sm text-forest-950 focus:border-bronze-500 focus:outline-none focus:ring-1 focus:ring-bronze-500';

export default function VehicleFilters({
  filters,
  onChange,
  onClear,
  mobileOpen,
  onMobileClose,
}: VehicleFiltersProps) {
  const makes = getAllMakes();
  const allModels = getAllModels();
  const models = filters.make ? getModelsForMake(filters.make) : allModels;
  const types = getVehicleTypes();
  const transmissions = getTransmissions();
  const fuelTypes = getFuelTypes();
  const conditions = getConditions();
  const { min: minPrice, max: maxPrice } = getPriceRange();
  const { min: minYear, max: maxYear } = getYearRange();

  const update = (key: keyof FilterState, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  const activeCount = Object.entries(filters).filter(
    ([key, value]) => key !== 'search' && value !== ''
  ).length;

  function FilterContent({ idPrefix }: { idPrefix: string }) {
    return (
      <div className="space-y-5">
        <div>
          <label htmlFor={`${idPrefix}-filter-make`} className={labelClass}>
            Make
          </label>
          <select
            id={`${idPrefix}-filter-make`}
            value={filters.make}
            onChange={(e) => {
              onChange({ ...filters, make: e.target.value, model: '' });
            }}
            className={inputClass}
          >
            <option value="">All Makes</option>
            {makes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-filter-model`} className={labelClass}>
            Model
          </label>
          <select
            id={`${idPrefix}-filter-model`}
            value={filters.model}
            onChange={(e) => update('model', e.target.value)}
            className={inputClass}
            disabled={!filters.make}
          >
            <option value="">All Models</option>
            {models.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={`${idPrefix}-filter-min-price`} className={labelClass}>
              Min Price
            </label>
            <input
              id={`${idPrefix}-filter-min-price`}
              type="number"
              min={minPrice}
              max={maxPrice}
              placeholder="₦0"
              value={filters.minPrice}
              onChange={(e) => update('minPrice', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`${idPrefix}-filter-max-price`} className={labelClass}>
              Max Price
            </label>
            <input
              id={`${idPrefix}-filter-max-price`}
              type="number"
              min={minPrice}
              max={maxPrice}
              placeholder="₦ Max"
              value={filters.maxPrice}
              onChange={(e) => update('maxPrice', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={`${idPrefix}-filter-min-year`} className={labelClass}>
              Min Year
            </label>
            <input
              id={`${idPrefix}-filter-min-year`}
              type="number"
              min={minYear}
              max={maxYear}
              placeholder={String(minYear)}
              value={filters.minYear}
              onChange={(e) => update('minYear', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`${idPrefix}-filter-max-year`} className={labelClass}>
              Max Year
            </label>
            <input
              id={`${idPrefix}-filter-max-year`}
              type="number"
              min={minYear}
              max={maxYear}
              placeholder={String(maxYear)}
              value={filters.maxYear}
              onChange={(e) => update('maxYear', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-filter-type`} className={labelClass}>
            Vehicle Type
          </label>
          <select
            id={`${idPrefix}-filter-type`}
            value={filters.type}
            onChange={(e) => update('type', e.target.value)}
            className={inputClass}
          >
            <option value="">All Types</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-filter-transmission`} className={labelClass}>
            Transmission
          </label>
          <select
            id={`${idPrefix}-filter-transmission`}
            value={filters.transmission}
            onChange={(e) => update('transmission', e.target.value)}
            className={inputClass}
          >
            <option value="">Any</option>
            {transmissions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-filter-fuel`} className={labelClass}>
            Fuel Type
          </label>
          <select
            id={`${idPrefix}-filter-fuel`}
            value={filters.fuelType}
            onChange={(e) => update('fuelType', e.target.value)}
            className={inputClass}
          >
            <option value="">Any</option>
            {fuelTypes.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-filter-condition`} className={labelClass}>
            Condition
          </label>
          <select
            id={`${idPrefix}-filter-condition`}
            value={filters.condition}
            onChange={(e) => update('condition', e.target.value)}
            className={inputClass}
          >
            <option value="">Any</option>
            {conditions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-filter-mileage`} className={labelClass}>
            Max Mileage (km)
          </label>
          <input
            id={`${idPrefix}-filter-mileage`}
            type="number"
            min={0}
            placeholder="No limit"
            value={filters.maxMileage}
            onChange={(e) => update('maxMileage', e.target.value)}
            className={inputClass}
          />
        </div>

        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-forest-900/20 px-4 py-2 text-sm font-medium text-forest-900 transition-colors hover:bg-ivory-100"
          >
            <X className="h-4 w-4" />
            Clear Filters ({activeCount})
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-24 rounded-lg border border-forest-900/10 bg-ivory-50 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-semibold text-forest-950">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </h2>
          </div>
          <FilterContent idPrefix="desktop" />
        </div>
      </aside>

      {/* Mobile drawer */}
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
                Filters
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
            <FilterContent idPrefix="mobile" />
          </div>
        </div>
      )}
    </>
  );
}
