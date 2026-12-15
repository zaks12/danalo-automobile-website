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
    title: 'People-first assistance',
    description:
      'Every customer deserves direct, respectful support when buying, selling, or exploring a vehicle swap.',
  },
];

const serviceIcons = [CarFront, Repeat2, Search];

export default function AboutPage() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsapp,
    `Hello, I would like to learn more about ${siteConfig.name}.`
  );

  return (
    <div className="min-h-screen bg-[#F7F7F5]">
      <section className="relative overflow-hidden bg-[#101214] py-20 lg:py-28">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#C99A18]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#E3B52A]">
                About D'NERO BEST
              </p>
              <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                A better way to move through the automobile market.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-gray-300">
                D'NERO BEST MOTORS LIMITED is a registered automobile business built around dependable service, suitable vehicles, and lasting customer relationships.
              </p>
            </div>
            <div className="border-l border-white/20 pl-6 text-gray-300 lg:mb-2">
              <p className="text-sm uppercase tracking-[0.18em] text-gray-500">Established</p>
              <p className="mt-2 text-5xl font-bold text-[#E3B52A]">{siteConfig.establishedYear}</p>
              <p className="mt-6 text-sm uppercase tracking-[0.18em] text-gray-500">Registered company</p>
              <p className="mt-2 text-2xl font-semibold text-white">RC {siteConfig.rcNumber}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {siteConfig.achievements.map((achievement) => (
            <div key={achievement.label} className="flex items-end justify-between border-b border-gray-200 pb-6">
              <p className="text-6xl font-bold tracking-tight text-[#101214] sm:text-7xl">{achievement.value}</p>
              <p className="max-w-[10rem] text-right text-sm font-semibold uppercase leading-relaxed tracking-[0.16em] text-[#A97800]">
                {achievement.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
          <SectionHeading
            eyebrow="Our Story"
            title="Built for a more dependable automobile experience."
            subtitle="D'NERO BEST exists to make vehicle decisions feel more informed, more personal, and more straightforward."
          />
          <div className="space-y-6 text-lg leading-relaxed text-gray-600">
            <p>
              Established in {siteConfig.establishedYear}, {siteConfig.fullName} serves customers across buying, selling, and vehicle exchange. We bring together practical guidance and a professional approach so every conversation starts from what the customer actually needs.
            </p>
            <p>
              From a first vehicle search to a considered swap, our aim is to create a trading experience built on clear information, direct communication, and respect for every customer&apos;s time.
            </p>
            <p>
              Our registered company identity and growing record of service reflect a business focused on doing the fundamentals well: listening carefully, presenting suitable options, and helping customers take the next step with confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#101214] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#E3B52A]">What we do</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">BUY. SELL. SWAP. DRIVE.</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {siteConfig.services.map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <div key={service.label} className="border border-white/15 bg-white/[0.04] p-7 transition-colors hover:border-[#E3B52A]">
                  <Icon className="h-8 w-8 text-[#E3B52A]" />
                  <h3 className="mt-12 text-2xl font-semibold text-white">{service.label}</h3>
                  <p className="mt-3 leading-relaxed text-gray-400">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#E3B52A] py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#5A4100]">Leadership</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-[#101214] sm:text-5xl">MEET THE FOUNDER &amp; CEO</h2>
           <div className="mt-8 grid grid-cols-2 gap-3">
  <div className="col-span-2 overflow-hidden border border-[#806000]/40 bg-[#D0A51F] shadow-xl">
    <img
      src="/images/46dcbecd-84d5-4447-9cb7-aa6d3e647b2a.jpg"
      alt="Anthony Okpave Oroko, Founder and CEO of D'NERO BEST MOTORS LIMITED"
      className="h-auto max-h-[500px] w-full object-contain"
      loading="lazy"
    />
  </div>

  {[
    { src: '/images/CEO-1.jpeg', alt: 'Anthony Okpave Oroko - Portrait 1' },
    { src: '/images/CEO-2.jpeg', alt: 'Anthony Okpave Oroko - Portrait 2' },
    { src: '/images/CEO-3.jpeg', alt: 'Anthony Okpave Oroko - Portrait 3' },
  ].map((photo) => (
    <div
      key={photo.src}
      className="overflow-hidden border border-[#806000]/40 bg-[#D0A51F] shadow-lg"
    >
      <img
        src={photo.src}
        alt={photo.alt}
        className="h-44 w-full object-contain"
        loading="lazy"
      />
    </div>
  ))}
</div>
          </div>
          <div className="lg:pt-16">
            <p className="text-3xl font-bold text-[#101214]">{siteConfig.founder.name}</p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#5A4100]">{siteConfig.founder.title}</p>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-[#302500]">
              <p>Originally from Utonkon, Ado Local Government Area of Benue State, Anthony Okpave Oroko is the Founder and Chief Executive Officer of D&apos;NERO BEST MOTORS LIMITED, an automobile business established in 2021.</p>
              <p>With a vision to build a trusted name in the automobile industry, Anthony leads the company&apos;s operations across vehicle sales, purchases and car exchanges. His approach is centred on connecting customers with suitable vehicles while creating a professional and dependable automobile trading experience.</p>
              <p>Under his leadership, D&apos;NERO BEST MOTORS LIMITED has recorded over 500 vehicle deliveries and achieved 99% client satisfaction, reflecting the company&apos;s commitment to serving its customers.</p>
              <p>Through his leadership and continued commitment to the business, Anthony aims to strengthen D&apos;NERO&apos;s position in the automobile sector and build lasting relationships with customers.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Standard" title="A relationship-led way of doing business." subtitle="The principles that shape how we show up for customers." center />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {principles.map((principle) => (
              <div key={principle.title} className="border border-gray-200 p-7">
                <principle.icon className="h-8 w-8 text-[#A97800]" />
                <h3 className="mt-8 text-xl font-semibold text-[#101214]">{principle.title}</h3>
                <p className="mt-3 leading-relaxed text-gray-600">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F7F5] py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#A97800]">Start a conversation</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#101214] sm:text-5xl">Your next move starts with a conversation.</h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/cars" className="inline-flex items-center justify-center gap-2 rounded-md bg-[#101214] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#292d31]">
              Browse Available Cars <ArrowRight className="h-4 w-4" />
            </Link>
            <WhatsAppButton href={whatsappUrl} label="Contact Us" variant="dark" />
          </div>
        </div>
      </section>
    </div>
  );
}
