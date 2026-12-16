import { MessageCircle, MapPin, Clock, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { buildWhatsAppUrl } from '@/utils/format';
import ContactForm from '@/components/common/ContactForm';
import WhatsAppButton from '@/components/common/WhatsAppButton';
import Breadcrumbs from '@/components/common/Breadcrumbs';

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsapp,
    `Hello, I would like to enquire about a vehicle at ${siteConfig.name}.`
  );

  return (
    <div className="min-h-screen bg-ivory-200">
      <div className="border-b border-forest-900/10 bg-ivory-100">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Contact' },
            ]}
          />
          <h1 className="font-display text-3xl font-semibold tracking-tight text-forest-950 sm:text-4xl">
            Get in Touch
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-forest-900/70">
            Have a question about a vehicle or want to discuss your next
            purchase? We are here to help.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Contact methods */}
          <div className="space-y-4">
            <div className="rounded-lg border border-forest-900/10 bg-ivory-50 p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-bronze-100">
                  <MessageCircle className="h-6 w-6 text-bronze-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-forest-900/60">
                    WhatsApp
                  </h2>
                  <p className="mt-1 break-words text-sm font-medium text-forest-950">
                    {siteConfig.contact.whatsappDisplay}
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-bronze-600 transition-colors hover:text-bronze-500"
                  >
                    Start a chat
                  </a>
                </div>
              </div>
            </div>

            {/* Telephone lines */}
            <div className="rounded-lg border border-forest-900/10 bg-ivory-50 p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-forest-100">
                  <Phone className="h-6 w-6 text-forest-700" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-forest-900/60">
                    Telephone
                  </h2>
                  <ul className="mt-2 space-y-1.5">
                    {siteConfig.contact.phones.map((phone) => (
                      <li key={phone.tel}>
                        <a
                          href={`tel:${phone.tel}`}
                          className="break-words text-sm font-medium text-forest-950 transition-colors hover:text-bronze-600"
                        >
                          {phone.display}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="rounded-lg border border-forest-900/10 bg-ivory-50 p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-forest-100">
                  <MapPin className="h-6 w-6 text-forest-700" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-forest-900/60">
                    Location
                  </h2>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-forest-950">
                    {siteConfig.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Business hours */}
            <div className="rounded-lg border border-forest-900/10 bg-ivory-50 p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-bronze-100">
                  <Clock className="h-6 w-6 text-bronze-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-forest-900/60">
                    Business Hours
                  </h2>
                  <ul className="mt-2 space-y-1.5">
                    {siteConfig.hours.map((entry) => (
                      <li
                        key={entry.day}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-forest-900/70">{entry.day}</span>
                        <span className="font-medium text-forest-950">
                          {entry.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {siteConfig.social.length > 0 && (
              <div className="rounded-lg border border-forest-900/10 bg-ivory-50 p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-forest-900/60">
                  Follow Us
                </h2>
                <ul className="mt-3 flex flex-wrap gap-3">
                  {siteConfig.social.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-md border border-forest-900/20 px-4 py-2 text-sm font-medium text-forest-900 transition-colors hover:border-bronze-500 hover:text-bronze-600"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-lg bg-forest-950 p-6">
              <p className="text-sm text-ivory-100/80">
                Prefer to chat instantly? Reach us on WhatsApp and we will get
                back to you as soon as possible.
              </p>
              <div className="mt-4">
                <WhatsAppButton
                  href={whatsappUrl}
                  label="Chat on WhatsApp"
                  variant="dark"
                />
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            <div className="rounded-lg border border-forest-900/10 bg-ivory-50 p-6 lg:p-8">
              <h2 className="font-display text-xl font-semibold text-forest-950">
                Send Us an Enquiry
              </h2>
              <p className="mt-2 text-sm text-forest-900/70">
                Fill out the form below and we will follow up with you.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
