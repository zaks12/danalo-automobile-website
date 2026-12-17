import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export default function VehicleSearch() {
  const navigate = useNavigate();
  const [reference, setReference] = useState('');

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = reference.trim();
    navigate(query ? `/cars?search=${encodeURIComponent(query)}` : '/cars');
  };

  return (
    <form
      onSubmit={handleSearch}
      className="mx-auto -mt-12 max-w-5xl rounded-xl bg-ivory-50 p-6 shadow-xl sm:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <label
            htmlFor="vehicle-reference-search"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest-900/60"
          >
            Search the catalogue
          </label>
          <input
            id="vehicle-reference-search"
            type="search"
            value={reference}
            onChange={(event) => setReference(event.target.value)}
            placeholder="Search by reference, e.g. Vehicle #001"
            className="w-full rounded-md border border-forest-900/20 bg-ivory-50 px-3 py-2.5 text-sm text-forest-950 focus:border-bronze-500 focus:outline-none focus:ring-1 focus:ring-bronze-500"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-forest-800 px-5 py-2.5 text-sm font-semibold text-ivory-100 transition-colors hover:bg-forest-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 focus-visible:ring-offset-2"
        >
          <Search className="h-4 w-4" />
          Search
        </button>
      </div>
    </form>
  );
}
