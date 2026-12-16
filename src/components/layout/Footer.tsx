import { Link } from 'react-router-dom';
import { MapPin, Mail, MessageCircle, Phone } from 'lucide-react';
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
    <footer className="bg-forest-950 text-ivory-100/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ivory-100 font-display text-2xl font-semibold text-forest-950">
                D
              </span>
              <span className="leading-tight">
                <span className="block font-display text-xl font-semibold tracking-tight text-ivory-100">
                  Dan'alo
                </span>
                <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-bronze-300">
                  Automobile Ltd.
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              {siteConfig.description}
            </p>
            <p className="mt-4 text-xs font-medium uppercase tracking-wider text-ivory-100/50">
              RC {siteConfig.rcNumber}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ivory-100">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors hover:text-ivory-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ivory-100">
              Vehicle Categories
            </h2>
            <ul className="mt-4 space-y-2">
              {categoryLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors hover:text-ivory-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ivory-100">
              Contact
            </h2>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze-300" />
                <span>{siteConfig.location}</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 shrink-0 text-bronze-300" />
                <a
                  href={`tel:${siteConfig.contact.whatsapp}`}
                  className="transition-colors hover:text-ivory-100"
                >
                  {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              {siteConfig.contact.phones.map((phone) => (
                <li key={phone.tel} className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 shrink-0 text-bronze-300" />
                  <a
                    href={`tel:${phone.tel}`}
                    className="transition-colors hover:text-ivory-100"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-bronze-500 px-4 py-2 text-sm font-semibold text-ivory-50 transition-colors hover:bg-bronze-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>

            {siteConfig.social.length > 0 && (
              <div className="mt-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ivory-100/50">
                  Follow Us
                </h3>
                <ul className="mt-2 flex flex-wrap gap-3">
                  {siteConfig.social.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-ivory-100/70 transition-colors hover:text-ivory-100"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-ivory-100/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs text-ivory-100/50">
              &copy; {new Date().getFullYear()} {siteConfig.fullName}. All
              rights reserved. RC {siteConfig.rcNumber}.
            </p>
            <div className="flex flex-col items-center gap-1 text-xs text-ivory-100/50 sm:items-end">
              <p className="italic">{siteConfig.tagline}</p>
              <p>
                Designed by{' '}
                <a
                  href="https://zarkode.com.ng/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ivory-100/70 transition-colors hover:text-bronze-300"
                >
                  Zarkode Digital Solutions
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
