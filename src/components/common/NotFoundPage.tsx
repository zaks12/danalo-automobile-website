import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-forest-950 px-4 text-center">
      <Compass className="h-16 w-16 text-bronze-300" />
      <h1 className="mt-6 font-display text-4xl font-semibold text-ivory-100 sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-ivory-100/60">
        The page you are looking for may have been moved or no longer exists.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center rounded-md bg-bronze-500 px-6 py-3 text-sm font-semibold text-ivory-50 transition-colors hover:bg-bronze-400"
      >
        Back to Home
      </Link>
    </div>
  );
}
