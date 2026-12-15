import { Link } from 'react-router-dom';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { buildWhatsAppUrl } from '@/utils/format';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Browse Cars', to: '/cars' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const categoryLinks = [
  { label: 'SUVs', to: '/cars?type=SUV' },
  { label: 'Sedans', to: '/cars?type=Sedan' },
  { label: 'Coupes', to: '/cars?type=Coupe' },
  { label: 'Trucks & Pickups', to: '/cars?type=Truck' },
  { label: 'Hatchbacks', to: '/cars?type=Hatchback' },
  { label: 'Luxury Vehicles', to: '/cars?type=Luxury' },
];

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsapp,
    `Hello, I would like to enquire about a vehicle at ${siteConfig.name}.`
  );

  return (
    <footer className="bg-[#101010] text-gray-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <img
              src={siteConfig.logo}
              alt={`${siteConfig.fullName} logo`}
              className="h-20 w-44 rounded-md object-cover object-center"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              {siteConfig.description}
            </p>
            <p className="mt-4 text-xs font-medium uppercase tracking-wider text-gray-500">
              RC {siteConfig.rcNumber} · Est. {siteConfig.establishedYear}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Vehicle Categories
            </h2>
            <ul className="mt-4 space-y-2">
              {categoryLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h2>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 shrink-0 text-[#D6A52A]" />
                <a
                  href={`tel:${siteConfig.contact.phone1}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contact.phone1}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 shrink-0 text-[#D6A52A]" />
                <a
                  href={`tel:${siteConfig.contact.phone2}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contact.phone2}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 shrink-0 text-[#D6A52A]" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-words transition-colors hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#D6A52A] px-4 py-2 text-sm font-semibold text-[#101010] transition-colors hover:bg-[#B87924]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>

            <div className="mt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Follow Us
              </h3>
              <ul className="mt-2 flex flex-wrap gap-3">
                {siteConfig.social.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gray-400 transition-colors hover:text-white"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} {siteConfig.fullName}. All
              rights reserved. RC {siteConfig.rcNumber}.
            </p>
            <p className="text-xs text-gray-500">
              Website by{' '}
              <a
                href={siteConfig.developerCredit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gray-400 transition-colors hover:text-white"
              >
                {siteConfig.developerCredit.label}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
