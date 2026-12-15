export const siteConfig = {
  name: "D'NERO BEST MOTORS",
  shortName: "D'NERO BEST",
  fullName: "D'NERO BEST MOTORS LIMITED",
  tagline: 'BUY. SELL. SWAP. DRIVE.',
  description:
    "D'NERO BEST MOTORS LIMITED is a registered automotive business in Abuja, Nigeria specialising in buying, selling, and swapping quality vehicles.",
  logo: '/images/63a5c34b-36c9-484c-8ae6-075eccec915a.jpg',
  establishedYear: 2021,
  rcNumber: '7960386',
  location: 'Gwarinpa–Kubwa Expressway, Abuja, Nigeria',
  founder: {
    name: 'Anthony Okpave Oroko',
    title: 'Founder & Chief Executive Officer',
  },
  services: [
    { label: 'Buy Vehicles', description: 'Find a vehicle that fits your needs and lifestyle.' },
    { label: 'Sell Vehicles', description: 'Connect with a professional team when it is time to sell.' },
    { label: 'Swap Vehicles', description: 'Explore a straightforward way to exchange your current car.' },
  ],
  achievements: [
    { value: '500+', label: 'Vehicles Delivered' },
    { value: '99%', label: 'Client Satisfaction' },
  ],
  inventoryNotice: 'Vehicle images, prices, and specifications currently shown are sample catalogue entries pending replacement with confirmed D\'NERO inventory.',
  currency: {
    symbol: '₦',
    code: 'NGN',
    locale: 'en-NG',
  },
  contact: {
    phone1: '08117409638',
    phone2: '08138012167',
    email: 'Anthonyoroko1994@gmail.com',
    whatsapp: '2348117409638',
    whatsappConfirmed: true,
  },
  hours: [
    { day: 'Monday – Friday', time: '8:00 AM – 6:00 PM' },
    { day: 'Saturday', time: '9:00 AM – 5:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
  social: [
    { label: 'TikTok', href: 'https://www.tiktok.com/@d_nero_best_motor_ltd?_r=1&_t=ZS-9AzlHxjy8qi' },
    { label: 'Instagram', href: 'https://www.instagram.com/kingnerotyson_oroko?dlrf=MXE5czZyM3Y4M3Vwag==' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100067726625460' },
  ],
  developerCredit: {
    label: 'Zarkode Digital Solutions',
    href: 'https://www.zarkode.com.ng',
  },
} as const;

export type SiteConfig = typeof siteConfig;
