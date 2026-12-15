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
    <div className="flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-gray-50 px-6 py-16 text-center">
      <SearchX className="h-12 w-12 text-gray-400" />
      <h3 className="mt-4 text-xl font-semibold text-[#101214]">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-gray-500">{message}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex items-center rounded-md bg-[#D6A52A] px-5 py-2.5 text-sm font-semibold text-[#101010] transition-colors hover:bg-[#B87924]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
