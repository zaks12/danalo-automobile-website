
import { useCallback, useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { siteConfig } from '@/config/site';
import { vehicles } from '@/data/vehicles';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/common/ScrollToTop';
import HomePage from '@/pages/HomePage';
import CarsPage from '@/pages/CarsPage';
import CarDetailPage from '@/pages/CarDetailPage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import NotFoundPage from '@/components/common/NotFoundPage';

const SITE_URL = 'https://dneromotors.com.ng';

const pageMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: `${siteConfig.name} | Car Dealership in Abuja, Nigeria`,
    description:
      'Looking to buy, sell or swap a car in Abuja? D’NERO BEST MOTORS LIMITED offers quality vehicles at Gwarinpa–Kubwa Expressway. Contact us today.',
  },
  '/cars': {
    title: `Cars for Sale in Abuja | ${siteConfig.name}`,
    description:
      'Browse available vehicles at D’NERO BEST MOTORS LIMITED in Abuja. Explore cars and contact us to enquire about buying, selling or swapping.',
  },
  '/about': {
    title: `About Us | ${siteConfig.name}`,
    description:
      `Learn about ${siteConfig.fullName}, an automotive dealership established in ${siteConfig.establishedYear} in Abuja, Nigeria.`,
  },
  '/contact': {
    title: `Contact Us | ${siteConfig.name}`,
    description:
      `Contact ${siteConfig.fullName} at ${siteConfig.location} for vehicle enquiries, buying, selling and swapping.`,
  },
};

function updateMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string
) {
  let tag = document.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );

  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }

  tag.setAttribute('content', content);
}

function updateCanonicalUrl(url: string) {
  let canonical = document.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );

  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }

  canonical.setAttribute('href', url);
}

function PageMetaManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath =
      pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

    const canonicalUrl = `${SITE_URL}${cleanPath}`;

    const pathSegments = cleanPath.split('/').filter(Boolean);
    const slug = pathSegments[pathSegments.length - 1];

    const vehicle = cleanPath.startsWith('/cars/')
      ? vehicles.find((item) => item.slug === slug)
      : undefined;

    const page = pageMeta[cleanPath];

    const formattedPrice = vehicle
      ? new Intl.NumberFormat('en-NG', {
          style: 'currency',
          currency: 'NGN',
          maximumFractionDigits: 0,
        }).format(vehicle.price)
      : '';

    const title = vehicle
      ? `${vehicle.year} ${vehicle.make} ${vehicle.model} for Sale in Abuja | ${siteConfig.name}`
      : page?.title ||
        `${siteConfig.name} — ${siteConfig.tagline}`;

    const description = vehicle
      ? `Explore the ${vehicle.year} ${vehicle.make} ${vehicle.model} priced at ${formattedPrice}. Contact D'NERO BEST MOTORS in Abuja for enquiries.`
      : page?.description || siteConfig.description;

    const imagePath =
      vehicle?.images[0]?.src || siteConfig.logo;

    const imageUrl = new URL(imagePath, SITE_URL).toString();

    // Browser title and standard SEO metadata
    document.title = title;
    updateMetaTag('name', 'description', description);
    updateCanonicalUrl(canonicalUrl);

    // Open Graph metadata
    updateMetaTag('property', 'og:type', 'website');
    updateMetaTag('property', 'og:title', title);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:url', canonicalUrl);
    updateMetaTag('property', 'og:image', imageUrl);
    updateMetaTag(
      'property',
      'og:image:alt',
      vehicle
        ? `${vehicle.year} ${vehicle.make} ${vehicle.model}`
        : siteConfig.fullName
    );

    // Twitter metadata
    updateMetaTag(
      'name',
      'twitter:card',
      'summary_large_image'
    );
    updateMetaTag('name', 'twitter:title', title);
    updateMetaTag('name', 'twitter:description', description);
    updateMetaTag('name', 'twitter:image', imageUrl);
  }, [pathname]);

  return null;
}

function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = useCallback(
    () => setMobileMenuOpen((prev) => !prev),
    []
  );

  const closeMobileMenu = useCallback(
    () => setMobileMenuOpen(false),
    []
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={toggleMobileMenu}
        onCloseMobileMenu={closeMobileMenu}
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cars" element={<CarsPage />} />
          <Route path="/cars/:slug" element={<CarDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageMetaManager />
      <AppLayout />
    </BrowserRouter>
  );
}
