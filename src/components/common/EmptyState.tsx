import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({
  title = 'No vehicles found',
  message = 'Try adjusting your filters or search terms to see more results.',
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-forest-900/10 bg-ivory-100 px-6 py-16 text-center">
      <SearchX className="h-12 w-12 text-forest-900/40" />
      <h3 className="mt-4 font-display text-xl font-semibold text-forest-950">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-forest-900/60">{message}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex items-center rounded-md bg-forest-800 px-5 py-2.5 text-sm font-semibold text-ivory-100 transition-colors hover:bg-forest-700"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
