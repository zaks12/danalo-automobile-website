import { Link } from 'react-router-dom';

interface Crumb {
  label: string;
  to?: string;
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-forest-900/60">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center gap-2">
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="transition-colors hover:text-bronze-600"
                >
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? 'text-forest-950' : ''}>
                  {item.label}
                </span>
              )}
              {!isLast && <span className="text-forest-900/30">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
