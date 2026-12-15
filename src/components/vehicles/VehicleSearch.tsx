import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { getAllMakes, getVehicleTypes, getPriceRange } from '@/data/vehicleHelpers';

export default function VehicleSearch() {
  const navigate = useNavigate();
  const makes = getAllMakes();
  const types = getVehicleTypes();
  const { min, max } = getPriceRange();

  const [make, setMake] = useState('');
  const [type, setType] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (make) params.set('make', make);
    if (type) params.set('type', type);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    const query = params.toString();
    navigate(query ? `/cars?${query}` : '/cars');
  };

  const selectClass =
    'w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-[#181818] focus:border-[#D6A52A] focus:outline-none focus:ring-1 focus:ring-[#D6A52A]';

  return (
    <form
      onSubmit={handleSearch}
      className="mx-auto -mt-12 max-w-5xl rounded-xl bg-white p-6 shadow-xl sm:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label
            htmlFor="search-make"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500"
          >
            Make
          </label>
          <select
            id="search-make"
            value={make}
            onChange={(e) => setMake(e.target.value)}
            className={selectClass}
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
          <label
            htmlFor="search-type"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500"
          >
            Vehicle Type
          </label>
          <select
            id="search-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={selectClass}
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
          <label
            htmlFor="search-min-price"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500"
          >
            Min Price
          </label>
          <input
            id="search-min-price"
            type="number"
            min={min}
            max={max}
            placeholder="₦0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className={selectClass}
          />
        </div>

        <div>
          <label
            htmlFor="search-max-price"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500"
          >
            Max Price
          </label>
          <input
            id="search-max-price"
            type="number"
            min={min}
            max={max}
            placeholder={`₦${max.toLocaleString()}`}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className={selectClass}
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#D6A52A] px-5 py-2.5 text-sm font-semibold text-[#101010] transition-colors hover:bg-[#B87924] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52A] focus-visible:ring-offset-2"
          >
            <Search className="h-4 w-4" />
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
