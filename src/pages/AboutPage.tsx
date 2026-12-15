import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CarFront,
  Eye,
  MessageSquare,
  Repeat2,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { siteConfig } from '@/config/site';
import { buildWhatsAppUrl } from '@/utils/format';
import { showroomImage } from '@/data/vehicles';
import SectionHeading from '@/components/common/SectionHeading';
import WhatsAppButton from '@/components/common/WhatsAppButton';

const principles = [
  {
    icon: ShieldCheck,
    title: 'Trust in every transaction',
    description:
      'We focus on clear conversations, dependable service, and vehicle guidance that helps customers move forward with confidence.',
  },
  {
    icon: Eye,
    title: 'Clarity before commitment',
    description:
      'Our approach is centred on useful information and a professional experience from first enquiry to final decision.',
  },
  {
    icon: MessageSquare,
    title: 'Comfort at every step',
    description:
      'Your comfort shapes how we communicate, negotiate, and deliver — from the first message to the final handover.',
  },
];

const serviceIcons = [CarFront, Repeat2, Search];

export default function AboutPage() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsapp,
    `Hello, I would like to learn more about ${siteConfig.name}.`
  );

  return (
    <div className="min-h-screen bg-ivory-100">
      <section className="relative overflow-hidden bg-forest-950 py-20 lg:py-28">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-bronze-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-bronze-300">
                About Dan'alo Automobile
              </p>
              <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ivory-100 sm:text-6xl lg:text-7xl">
                A better way to move through the automobile market.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ivory-100/80">
                {siteConfig.fullName} is a registered automobile dealership
                built around dependable service, quality vehicles, and lasting
                customer relationships.
              </p>
            </div>
            <div className="border-l border-ivory-100/20 pl-6 text-ivory-100/80 lg:mb-2">
              <p className="text-sm uppercase tracking-[0.18em] text-ivory-100/50">
                Slogan
              </p>
              <p className="mt-2 font-display text-2xl font-semibold italic text-bronze-300">
                {siteConfig.tagline}
              </p>
              <p className="mt-6 text-sm uppercase tracking-[0.18em] text-ivory-100/50">
                Registered company
              </p>
              <p className="mt-2 text-2xl font-semibold text-ivory-100">
                RC {siteConfig.rcNumber}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
          <SectionHeading
            eyebrow="Our Story"
            title="Built for a more dependable automobile experience."
            subtitle="Dan'alo Automobile exists to make vehicle decisions feel more informed, more personal, and more straightforward."
          />
          <div>
            <div className="overflow-hidden rounded-xl shadow-xl">
              <img
                src={showroomImage.src}
                alt={showroomImage.alt}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-forest-900/80">
              <p>
                {siteConfig.fullName} serves customers across buying, selling,
                and vehicle exchange from our location in Katampe, along the
                Kubwa Express Road in Abuja. We bring together practical
                guidance and a professional approach so every conversation
                starts from what the customer actually needs.
              </p>
              <p>
                From a first vehicle search to a considered swap, our aim is
                to create a trading experience built on clear information,
                direct communication, and respect for every customer's time.
              </p>
              <p>
                Our registered company identity reflects a business focused on
                doing the fundamentals well: listening carefully, presenting
                suitable options, and helping customers take the next step
                with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest-950 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-bronze-300">
              What we do
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ivory-100 sm:text-5xl">
              Buy. Sell. Swap.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {siteConfig.services.map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <div
                  key={service.label}
                  className="border border-ivory-100/15 bg-ivory-100/[0.04] p-7 transition-colors hover:border-bronze-400"
                >
                  <Icon className="h-8 w-8 text-bronze-300" />
                  <h3 className="mt-12 font-display text-2xl font-semibold text-ivory-100">
                    {service.label}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ivory-100/60">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Standard"
            title="A relationship-led way of doing business."
            subtitle="The principles that shape how we show up for customers."
            center
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="border border-forest-900/10 bg-ivory-50 p-7"
              >
                <principle.icon className="h-8 w-8 text-bronze-600" />
                <h3 className="mt-8 font-display text-xl font-semibold text-forest-950">
                  {principle.title}
                </h3>
                <p className="mt-3 leading-relaxed text-forest-900/70">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory-200 py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-bronze-600">
            Start a conversation
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-forest-950 sm:text-5xl">
            Your next move starts with a conversation.
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/cars"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-forest-800 px-6 py-3 text-sm font-semibold text-ivory-100 transition-colors hover:bg-forest-700"
            >
              Browse Available Cars <ArrowRight className="h-4 w-4" />
            </Link>
            <WhatsAppButton href={whatsappUrl} label="Contact Us" variant="dark" />
          </div>
        </div>
      </section>
    </div>
  );
}
