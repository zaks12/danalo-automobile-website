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
    description: 'Every vehicle is chosen with quality and value in mind.',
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
    description: 'Reach us easily through WhatsApp, phone, or email.',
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
      'WhatsApp, telephone, and email options make it simple to reach out and start a conversation about any vehicle.',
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
      <section className="relative flex min-h-[600px] items-center overflow-hidden bg-[#101010] lg:min-h-[700px]">
        <img
          src="https://images.pexels.com/photos/16510641/pexels-photo-16510641.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Black SUV navigating a mountain road"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
          loading="eager"
          // @ts-expect-error fetchpriority is valid HTML but not in React types yet
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101010] via-[#101010]/80 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#D6A52A]">
              {siteConfig.tagline}
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Buy, Sell, Swap and Drive with Confidence.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300">
              D'NERO BEST MOTORS LIMITED makes every vehicle journey clearer, more convenient, and more dependable.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                to="/cars"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D6A52A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B87924] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010]"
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

      {/* Featured Lexus Promotional Video */}
      <section className="bg-[#101010] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#D6A52A]">
                Featured Vehicle
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                Experience the Lexus.
                <span className="block text-[#D6A52A]">
                  Discover the D'NERO Difference.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-300">
                Take a closer look at this Lexus featured by D'NERO BEST
                MOTORS LIMITED. Discover quality, style and confidence
                with every drive.
              </p>
            </div>

            <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
              <video
                controls
                playsInline
                preload="metadata"
                className="block h-auto w-full"
                aria-label="D'NERO Lexus promotional video"
              >
                <source
                  src="/videos/dnero-lexus-promo.mp4"
                  type="video/mp4"
                />
                Your browser does not support video playback.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Services and achievements */}

      <section className="relative z-10 -mt-8 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-xl sm:grid-cols-3 sm:p-6">
            {siteConfig.services.map((service) => (
              <Link
                key={service.label}
                to="/contact"
                className="group rounded-lg border border-gray-100 p-5 transition-colors hover:border-[#C99A18] hover:bg-[#FFFBEB]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A97800]">
                  D'NERO SERVICE
                </p>
                <h2 className="mt-2 text-xl font-bold text-[#181818]">
                  {service.label}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex text-sm font-semibold text-[#181818] transition-colors group-hover:text-[#A97800]">
                  Enquire now <ArrowRight className="ml-2 h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 rounded-xl bg-[#181818] px-6 py-5 text-center sm:px-10">
            {siteConfig.achievements.map((achievement) => (
              <div key={achievement.label}>
                <p className="text-3xl font-bold text-[#E3B52A] sm:text-4xl">{achievement.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-gray-300 sm:text-sm">
                  {achievement.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial introduction */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#A97800]">
              Our Approach
            </p>
            <h2 className="mt-4 max-w-md text-4xl font-bold leading-tight tracking-tight text-[#181818] sm:text-5xl">
              DRIVEN BY TRUST. BUILT ON AUTOMOTIVE EXCELLENCE.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-gray-600 lg:pt-8">
            <p>
              {siteConfig.fullName} is an automobile company committed to making vehicle ownership and exchange more accessible. We specialise in buying, selling and swapping vehicles, connecting customers with opportunities to find their next car or make a valuable exchange.
            </p>
            <p>
              Our philosophy is built around customer satisfaction, professionalism and creating a dependable experience throughout every vehicle transaction.
            </p>
          </div>
        </div>
      </section>

      {/* Search Panel */}
      <div className="relative z-10 bg-gray-50 pb-20">
        <VehicleSearch />

        {/* Trust Indicators */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
            {trustIndicators.map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-start gap-3 rounded-lg border border-gray-200 bg-white p-6"
              >
                <item.icon className="h-8 w-8 text-[#D6A52A]" />
                <h3 className="text-base font-semibold text-[#181818]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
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
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#D6A52A] transition-colors hover:text-[#B87924]"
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/90 via-[#101010]/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-xl font-bold text-white">
                      {category.label}
                    </h3>
                    <p className="mt-1 text-sm text-gray-300">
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
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why D'NERO BEST"
            title="Why Choose Us?"
            subtitle="We focus on making your vehicle search clear, convenient, and trustworthy."
            center
          />
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F4E7C1]">
                  <item.icon className="h-6 w-6 text-[#D6A52A]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#181818]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#101010] py-16 lg:py-24">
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
                className="relative rounded-lg border border-white/10 bg-white/5 p-8"
              >
                <span className="text-4xl font-bold text-white/10">
                  {item.step}
                </span>
                <item.icon className="mt-4 h-8 w-8 text-[#D6A52A]" />
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Arrivals */}
      <section className="bg-gray-50 py-16 lg:py-24">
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
      <section className="bg-[#181818] py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to Find Your Perfect Car?
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Explore our available vehicles or speak with our team about your next
            purchase.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              to="/cars"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D6A52A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B87924]"
            >
              Browse Available Cars
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Sell Your Car
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Swap Your Car
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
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
