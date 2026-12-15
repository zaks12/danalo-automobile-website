import { useMemo, useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Search as SearchIcon, X } from 'lucide-react';
import { vehicles } from '@/data/vehicles';
import { siteConfig } from '@/config/site';
import VehicleFilters, {
  initialFilters,
  type FilterState,
} from '@/components/vehicles/VehicleFilters';
import VehicleGrid from '@/components/vehicles/VehicleGrid';
import EmptyState from '@/components/common/EmptyState';

type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'year-desc'
  | 'mileage-asc';

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'year-desc', label: 'Newest Model Year' },
  { value: 'mileage-asc', label: 'Lowest Mileage' },
];

export default function CarsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [sort, setSort] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Read URL params on mount and when URL changes
  useEffect(() => {
    const newFilters: FilterState = {
      ...initialFilters,
      search: searchParams.get('search') || '',
      make: searchParams.get('make') || '',
      model: searchParams.get('model') || '',
      minPrice: searchParams.get('minPrice') || '',
      maxPrice: searchParams.get('maxPrice') || '',
      minYear: searchParams.get('minYear') || '',
      maxYear: searchParams.get('maxYear') || '',
      type: searchParams.get('type') || '',
      transmission: searchParams.get('transmission') || '',
      fuelType: searchParams.get('fuelType') || '',
      condition: searchParams.get('condition') || '',
      maxMileage: searchParams.get('maxMileage') || '',
    };
    setFilters(newFilters);
  }, [searchParams]);

  // Update URL when filters change
  const updateUrl = useCallback(
    (newFilters: FilterState) => {
      const params = new URLSearchParams();
      Object.entries(newFilters).forEach(([key, value]) => {
        if (value) params.set(key, value);
      });
      setSearchParams(params, { replace: true });
    },
    [setSearchParams]
  );

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    updateUrl(newFilters);
  };

  const handleClear = () => {
    setFilters(initialFilters);
    setSearchParams({}, { replace: true });
  };

  const activeFilterCount = Object.entries(filters).filter(
    ([key, value]) => key !== 'search' && value !== ''
  ).length;

  const activeFilterLabels: { key: keyof FilterState; label: string }[] = [];
  if (filters.make) activeFilterLabels.push({ key: 'make', label: filters.make });
  if (filters.model) activeFilterLabels.push({ key: 'model', label: filters.model });
  if (filters.type) activeFilterLabels.push({ key: 'type', label: filters.type });
  if (filters.transmission) activeFilterLabels.push({ key: 'transmission', label: filters.transmission });
  if (filters.fuelType) activeFilterLabels.push({ key: 'fuelType', label: filters.fuelType });
  if (filters.condition) activeFilterLabels.push({ key: 'condition', label: filters.condition });
  if (filters.minPrice) activeFilterLabels.push({ key: 'minPrice', label: `Min ₦${Number(filters.minPrice).toLocaleString()}` });
  if (filters.maxPrice) activeFilterLabels.push({ key: 'maxPrice', label: `Max ₦${Number(filters.maxPrice).toLocaleString()}` });
  if (filters.minYear) activeFilterLabels.push({ key: 'minYear', label: `From ${filters.minYear}` });
  if (filters.maxYear) activeFilterLabels.push({ key: 'maxYear', label: `To ${filters.maxYear}` });
  if (filters.maxMileage) activeFilterLabels.push({ key: 'maxMileage', label: `Under ${Number(filters.maxMileage).toLocaleString()} km` });

  const removeFilter = (key: keyof FilterState) => {
    handleFilterChange({ ...filters, [key]: '' });
  };

  const filteredVehicles = useMemo(() => {
    let result = [...vehicles];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (v) =>
          v.make.toLowerCase().includes(q) ||
          v.model.toLowerCase().includes(q)
      );
    }
    if (filters.make) result = result.filter((v) => v.make === filters.make);
    if (filters.model) result = result.filter((v) => v.model === filters.model);
    if (filters.type) result = result.filter((v) => v.type === filters.type);
    if (filters.transmission)
      result = result.filter((v) => v.transmission === filters.transmission);
    if (filters.fuelType)
      result = result.filter((v) => v.fuelType === filters.fuelType);
    if (filters.condition)
      result = result.filter((v) => v.condition === filters.condition);
    if (filters.minPrice)
      result = result.filter((v) => v.price >= Number(filters.minPrice));
    if (filters.maxPrice)
      result = result.filter((v) => v.price <= Number(filters.maxPrice));
    if (filters.minYear)
      result = result.filter((v) => v.year >= Number(filters.minYear));
    if (filters.maxYear)
      result = result.filter((v) => v.year <= Number(filters.maxYear));
    if (filters.maxMileage)
      result = result.filter((v) => v.mileage <= Number(filters.maxMileage));

    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'year-desc':
        result.sort((a, b) => b.year - a.year);
        break;
      case 'mileage-asc':
        result.sort((a, b) => a.mileage - b.mileage);
        break;
      case 'featured':
      default:
        result.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return result;
  }, [filters, sort]);

  return (
    <div className="min-h-screen bg-ivory-200">
      <div className="border-b border-forest-900/10 bg-ivory-100">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-forest-950 sm:text-4xl">
            Explore Our Inventory
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-forest-900/70">
            Find a vehicle that fits your needs, preferences, and budget.
          </p>
          <p className="mt-4 max-w-3xl rounded-md border border-bronze-300 bg-bronze-50 px-4 py-3 text-sm leading-relaxed text-bronze-800">
            The vehicle images, prices, and specifications currently shown are
            sample catalogue entries pending replacement with confirmed
            Dan'alo Automobile inventory.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Search bar + mobile filter toggle */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={filters.search}
              onChange={(e) =>
                handleFilterChange({ ...filters, search: e.target.value })
              }
              placeholder="Search by make or model..."
              aria-label="Search vehicles"
              className="w-full rounded-md border border-forest-900/20 bg-ivory-50 py-2.5 pl-10 pr-3 text-sm text-forest-950 focus:border-bronze-500 focus:outline-none focus:ring-1 focus:ring-bronze-500"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-2 rounded-md border border-forest-900/20 bg-ivory-50 px-4 py-2.5 text-sm font-medium text-forest-900 transition-colors hover:bg-ivory-100 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-bronze-500 px-1.5 text-xs font-semibold text-ivory-50">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-sm text-forest-900/60">
                Sort:
              </label>
              <select
                id="sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="rounded-md border border-forest-900/20 bg-ivory-50 px-3 py-2 text-sm text-forest-950 focus:border-bronze-500 focus:outline-none focus:ring-1 focus:ring-bronze-500"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <p className="mb-4 text-sm text-forest-900/70" aria-live="polite">
          {filteredVehicles.length}{' '}
          {filteredVehicles.length === 1 ? 'vehicle' : 'vehicles'} found
        </p>

        {activeFilterCount > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {activeFilterLabels.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => removeFilter(chip.key)}
                className="inline-flex items-center gap-1.5 rounded-full border border-forest-900/20 bg-ivory-50 px-3 py-1.5 text-xs font-medium text-forest-900 transition-colors hover:border-forest-900/40 hover:bg-ivory-100"
              >
                {chip.label}
                <X className="h-3 w-3 text-forest-900/40" />
              </button>
            ))}
            <button
              type="button"
              onClick={handleClear}
              className="ml-1 text-xs font-semibold text-bronze-600 transition-colors hover:text-bronze-500"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="flex gap-8">
          <VehicleFilters
            filters={filters}
            onChange={handleFilterChange}
            onClear={handleClear}
            mobileOpen={mobileFiltersOpen}
            onMobileClose={() => setMobileFiltersOpen(false)}
          />

          <div className="min-w-0 flex-1">
            {filteredVehicles.length > 0 ? (
              <VehicleGrid vehicles={filteredVehicles} />
            ) : (
              <EmptyState
                title="No vehicles found"
                message="No vehicles match your current filters. Try adjusting or clearing your filters to see more results."
                actionLabel="Clear All Filters"
                onAction={handleClear}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
