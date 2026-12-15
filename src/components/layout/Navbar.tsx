import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/config/site';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Browse Cars', to: '/cars' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

interface NavbarProps {
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}

export default function Navbar({
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
}: NavbarProps) {
  const location = useLocation();

  useEffect(() => {
    onCloseMobileMenu();
  }, [location.pathname, onCloseMobileMenu]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 border-b border-forest-900/10 bg-ivory-100/95 backdrop-blur-md">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label={`${siteConfig.name} home`}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-900 font-display text-2xl font-semibold text-ivory-100">
            D
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-semibold tracking-tight text-forest-950 sm:text-2xl">
              Dan'alo
            </span>
            <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-bronze-600">
              Automobile Ltd.
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`text-sm font-medium transition-colors hover:text-bronze-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-100 ${
                  isActive(link.to) ? 'text-bronze-600' : 'text-forest-800'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Link
            to="/cars"
            className="inline-flex items-center rounded-md bg-forest-800 px-5 py-2.5 text-sm font-semibold text-ivory-100 transition-colors hover:bg-forest-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-600 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-100"
          >
            Explore Inventory
          </Link>
        </div>

        <button
          type="button"
          onClick={onToggleMobileMenu}
          className="inline-flex items-center justify-center rounded-md p-2 text-forest-900 hover:text-forest-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 lg:hidden"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-forest-900/10 bg-ivory-100 lg:hidden"
        >
          <ul className="space-y-1 px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`block rounded-md px-3 py-2.5 text-base font-medium transition-colors hover:bg-forest-50 ${
                    isActive(link.to)
                      ? 'text-bronze-600'
                      : 'text-forest-900'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                to="/cars"
                className="block rounded-md bg-forest-800 px-3 py-2.5 text-center text-base font-semibold text-ivory-100 transition-colors hover:bg-forest-700"
              >
                Explore Inventory
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
