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
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101010]/95 backdrop-blur-md">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label={`${siteConfig.name} home`}
        >
          <img
            src={siteConfig.logo}
            alt={`${siteConfig.fullName} logo`}
            className="h-11 w-28 rounded-md object-cover object-center sm:h-14 sm:w-36"
          />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`text-sm font-medium transition-colors hover:text-[#D6A52A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010] ${
                  isActive(link.to) ? 'text-[#D6A52A]' : 'text-gray-300'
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
            className="inline-flex items-center rounded-md bg-[#D6A52A] px-5 py-2.5 text-sm font-semibold text-[#101010] transition-colors hover:bg-[#B87924] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010]"
          >
            Explore Inventory
          </Link>
        </div>

        <button
          type="button"
          onClick={onToggleMobileMenu}
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52A] lg:hidden"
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
          className="border-t border-white/10 bg-[#101010] lg:hidden"
        >
          <ul className="space-y-1 px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`block rounded-md px-3 py-2.5 text-base font-medium transition-colors hover:bg-white/5 ${
                    isActive(link.to)
                      ? 'text-[#D6A52A]'
                      : 'text-gray-200'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                to="/cars"
                className="block rounded-md bg-[#D6A52A] px-3 py-2.5 text-center text-base font-semibold text-[#101010] transition-colors hover:bg-[#B87924]"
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
