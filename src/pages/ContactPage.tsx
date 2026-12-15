import { MessageCircle, Phone, Mail, Clock, MapPin } from 'lucide-react';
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

  const contactMethods = [
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: siteConfig.contact.phone1,
      href: whatsappUrl,
      cta: 'Start a chat',
      external: true,
    },
    {
      icon: Phone,
      label: 'Telephone 1',
      value: siteConfig.contact.phone1,
      href: `tel:${siteConfig.contact.phone1}`,
      cta: 'Call now',
      external: false,
    },
    {
      icon: Phone,
      label: 'Telephone 2',
      value: siteConfig.contact.phone2,
      href: `tel:${siteConfig.contact.phone2}`,
      cta: 'Call now',
      external: false,
    },
    {
      icon: Mail,
      label: 'Email',
      value: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
      cta: 'Send an email',
      external: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Contact' },
            ]}
          />
          <h1 className="text-3xl font-bold tracking-tight text-[#101214] sm:text-4xl">
            Get in Touch
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-gray-600">
            Have a question about a vehicle or want to discuss your next
            purchase? We are here to help.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Contact methods */}
          <div className="space-y-4">
            {contactMethods.map((method) => (
              <div
                key={method.label}
                className="rounded-lg border border-gray-200 bg-white p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F4E7C1]">
                    <method.icon className="h-6 w-6 text-[#D6A52A]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                      {method.label}
                    </h2>
                    <p className="mt-1 break-words text-sm font-medium text-[#101214]">
                      {method.value}
                    </p>
                    <a
                      href={method.href}
                      {...(method.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#D6A52A] transition-colors hover:text-[#B87924]"
                    >
                      {method.cta}
                    </a>
                  </div>
                </div>
              </div>
            ))}

            {/* Location */}
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#FFFBEB]">
                  <MapPin className="h-6 w-6 text-[#A97800]" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Location</h2>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-[#101214]">{siteConfig.location}</p>
                </div>
              </div>
            </div>

            {/* Business hours */}
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F4E7C1]">
                  <Clock className="h-6 w-6 text-[#D6A52A]" />
                </div>
                <div className="flex-1">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                    Business Hours
                  </h2>
                  <ul className="mt-2 space-y-1.5">
                    {siteConfig.hours.map((entry) => (
                      <li
                        key={entry.day}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-gray-600">{entry.day}</span>
                        <span className="font-medium text-[#101214]">
                          {entry.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                Follow Us
              </h2>
              <ul className="mt-3 flex flex-wrap gap-3">
                {siteConfig.social.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-[#D6A52A] hover:text-[#D6A52A]"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg bg-[#101010] p-6">
              <p className="text-sm text-gray-300">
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
            <div className="rounded-lg border border-gray-200 bg-white p-6 lg:p-8">
              <h2 className="text-xl font-bold text-[#101214]">
                Send Us an Enquiry
              </h2>
              <p className="mt-2 text-sm text-gray-600">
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
