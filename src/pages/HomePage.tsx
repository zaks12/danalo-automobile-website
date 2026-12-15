import { Link } from 'react-router-dom';
import {
  Search,
  ShieldCheck,
  MessageSquare,
  Phone,
  ArrowRight,
  Eye,
  Scale,
  Send,
  ClipboardCheck,
  Headset,
  Zap,
} from 'lucide-react';
import { siteConfig } from '@/config/site';
import { heroImage, interiorImage } from '@/data/vehicles';
import { buildWhatsAppUrl } from '@/utils/format';
import { getFeaturedVehicles, getLatestArrivals } from '@/data/vehicleHelpers';
import { vehicleTypeCategories } from '@/data/vehicles';
import VehicleSearch from '@/components/vehicles/VehicleSearch';
import VehicleCard from '@/components/vehicles/VehicleCard';
import SectionHeading from '@/components/common/SectionHeading';
import WhatsAppButton from '@/components/common/WhatsAppButton';

const trustIndicators = [
  {
    icon: ShieldCheck,
    title: 'Carefully Selected Vehicles',
    description: 'Every vehicle is chosen with quality and your comfort in mind.',
  },
  {
    icon: Eye,
    title: 'Transparent Vehicle Information',
    description: 'Clear specifications and honest details for every listing.',
  },
  {
    icon: MessageSquare,
    title: 'Direct Customer Assistance',
    description: 'Speak with our team directly for personalised support.',
  },
  {
    icon: Phone,
    title: 'Convenient Enquiries',
    description: 'Reach us easily through WhatsApp or a quick phone call.',
  },
];

const whyChooseUs = [
  {
    icon: ShieldCheck,
    title: 'Quality-Focused Vehicle Selection',
    description:
      'We focus on vehicles that meet practical needs and deliver lasting value, so you can browse with confidence.',
  },
  {
    icon: ClipboardCheck,
    title: 'Clear Vehicle Information',
    description:
      'Each listing includes detailed specifications, features, and photographs to help you make an informed decision.',
  },
  {
    icon: Zap,
    title: 'Convenient Enquiries',
    description:
      'WhatsApp and telephone options make it simple to reach out and start a conversation about any vehicle.',
  },
  {
    icon: Headset,
    title: 'Personalised Customer Assistance',
    description:
      'Our team is available to answer your questions, discuss your preferences, and guide you through the next steps.',
  },
];

const howItWorks = [
  {
    step: '01',
    icon: Search,
    title: 'Discover',
    description: 'Browse the available inventory and find vehicles that catch your eye.',
  },
  {
    step: '02',
    icon: Scale,
    title: 'Compare',
    description: 'Review vehicle specifications, prices, and features side by side.',
  },
  {
    step: '03',
    icon: Send,
    title: 'Enquire',
    description: 'Contact the dealership to discuss a vehicle and arrange next steps.',
  },
];

export default function HomePage() {
  const featuredVehicles = getFeaturedVehicles(6);
  const latestArrivals = getLatestArrivals(4);
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsapp,
    `Hello, I would like to enquire about a vehicle at ${siteConfig.name}.`
  );

  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[600px] items-center overflow-hidden bg-forest-950 lg:min-h-[700px]">
        <img
          src={heroImage.src}
          alt={heroImage.alt}
          className="absolute inset-0 h-full w-full object-cover opacity-45"
          loading="eager"
          // @ts-expect-error fetchpriority is valid HTML but not in React types yet
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/80 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-bronze-300">
              {siteConfig.tagline}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight text-ivory-100 sm:text-5xl lg:text-6xl">
              A refined way to find
              <span className="block italic text-bronze-300">
                your next vehicle.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory-100/80">
              {siteConfig.fullName} offers a curated selection of quality
              vehicles in Abuja, with a buying experience built entirely
              around your comfort.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                to="/cars"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-bronze-500 px-6 py-3 text-sm font-semibold text-ivory-50 transition-colors hover:bg-bronze-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze-400 focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950"
              >
                Browse Available Cars
                <ArrowRight className="h-4 w-4" />
              </Link>
              <WhatsAppButton
                href={whatsappUrl}
                label="Contact Us"
                variant="outline"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services and achievements */}
      <section className="relative z-10 -mt-8 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-forest-900/10 bg-ivory-50 p-4 shadow-xl sm:grid-cols-3 sm:p-6">
            {siteConfig.services.map((service) => (
              <Link
                key={service.label}
                to="/contact"
                className="group rounded-lg border border-transparent p-5 transition-colors hover:border-bronze-300 hover:bg-ivory-200"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze-600">
                  DAN'ALO SERVICE
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-forest-950">
                  {service.label}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-forest-900/70">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center text-sm font-semibold text-forest-800 transition-colors group-hover:text-bronze-600">
                  Enquire now <ArrowRight className="ml-2 h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 rounded-xl bg-forest-900 px-6 py-5 text-center sm:px-10">
            {siteConfig.achievements.map((achievement) => (
              <div key={achievement.label}>
                <p className="font-display text-2xl font-semibold text-bronze-300 sm:text-3xl">
                  {achievement.value}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-ivory-100/70 sm:text-sm">
                  {achievement.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial introduction */}
      <section className="bg-ivory-100 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="overflow-hidden rounded-xl shadow-2xl">
            <img
              src={interiorImage.src}
              alt={interiorImage.alt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-bronze-600">
              Our Approach
            </p>
            <h2 className="mt-4 max-w-md font-display text-4xl font-semibold leading-tight tracking-tight text-forest-950 sm:text-5xl">
              Comfort is not a feature. It is our standard.
            </h2>
            <div className="mt-6 space-y-6 text-lg leading-relaxed text-forest-900/80">
              <p>
                {siteConfig.fullName} is a registered automobile dealership in
                Katampe, Abuja. We help customers buy, sell, and swap vehicles
                with clear information, honest guidance, and a service
                experience that puts your comfort first.
              </p>
              <p>
                From your first enquiry to the moment you drive away, our team
                is committed to making every step feel considered and
                effortless.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search Panel */}
      <div className="relative z-10 bg-ivory-200 pb-20">
        <VehicleSearch />

        {/* Trust Indicators */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
            {trustIndicators.map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-start gap-3 rounded-lg border border-forest-900/10 bg-ivory-50 p-6"
              >
                <item.icon className="h-8 w-8 text-bronze-500" />
                <h3 className="text-base font-semibold text-forest-950">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-forest-900/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Featured Vehicles */}
          <div className="py-12">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Featured"
                title="Featured Vehicles"
                subtitle="A selection of vehicles chosen for their quality, value, and appeal."
              />
              <Link
                to="/cars"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-bronze-600 transition-colors hover:text-bronze-500"
              >
                View All Vehicles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          </div>

          {/* Browse by Type */}
          <div className="py-12">
            <SectionHeading
              eyebrow="Categories"
              title="Browse by Vehicle Type"
              subtitle="Find the right body style for your needs and preferences."
              center
            />
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {vehicleTypeCategories.map((category) => (
                <Link
                  key={category.type}
                  to={`/cars?type=${category.type}`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-lg"
                >
                  <img
                    src={category.image}
                    alt={category.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-display text-xl font-semibold text-ivory-100">
                      {category.label}
                    </h3>
                    <p className="mt-1 text-sm text-ivory-100/80">
                      {category.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <section className="bg-ivory-100 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Dan'alo"
            title="Why Choose Us?"
            subtitle="We focus on making your vehicle search clear, convenient, and comfortable."
            center
          />
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-bronze-100">
                  <item.icon className="h-6 w-6 text-bronze-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-forest-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest-900/70">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-forest-950 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Process"
            title="How It Works"
            subtitle="A simple three-step journey from discovery to enquiry."
            light
            center
          />
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {howItWorks.map((item) => (
              <div
                key={item.step}
                className="relative rounded-lg border border-ivory-100/10 bg-ivory-100/5 p-8"
              >
                <span className="font-display text-4xl font-semibold text-ivory-100/10">
                  {item.step}
                </span>
                <item.icon className="mt-4 h-8 w-8 text-bronze-300" />
                <h3 className="mt-4 text-lg font-semibold text-ivory-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory-100/60">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Arrivals */}
      <section className="bg-ivory-200 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Sample Inventory"
            title="Explore Vehicle Options"
            subtitle="Browse the current catalogue while our latest client inventory is being prepared."
          />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {latestArrivals.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest-900 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ivory-100 sm:text-4xl">
            Ready to Find Your Perfect Car?
          </h2>
          <p className="mt-4 text-lg text-ivory-100/80">
            Explore our available vehicles or speak with our team about your
            next purchase. Your comfort is our commitment.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              to="/cars"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-bronze-500 px-6 py-3 text-sm font-semibold text-ivory-50 transition-colors hover:bg-bronze-400"
            >
              Browse Available Cars
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ivory-100/30 px-6 py-3 text-sm font-semibold text-ivory-100 transition-colors hover:bg-ivory-100/10"
            >
              Contact Us
            </Link>
            <WhatsAppButton
              href={whatsappUrl}
              label="Chat on WhatsApp"
              variant="outline"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
