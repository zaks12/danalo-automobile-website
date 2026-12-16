export const siteConfig = {
  name: "Dan'alo Automobile",
  shortName: "Dan'alo",
  fullName: "Dan'alo Automobile Ltd.",
  tagline: 'Your comfort is our commitment!',
  description:
    "Dan'alo Automobile Ltd. is a registered automobile dealership in Katampe, Abuja, Nigeria offering a curated selection of quality vehicles with a service experience built around your comfort.",
  establishedYear: 2024,
  rcNumber: '1710993',
  location: 'Katampe, Kubwa Express Road, Abuja, Nigeria',
  socialPreviewImage: '/images/danalo-social-preview.jpg',
  currency: {
    symbol: '₦',
    code: 'NGN',
    locale: 'en-NG',
  },
  contact: {
    whatsapp: '2347062077362',
    whatsappDisplay: '0706 207 7362',
    whatsappConfirmed: true,
    phones: [
      { display: '+234 803 848 4763', tel: '+2348038484763' },
      { display: '+234 806 415 1758', tel: '+2348064151758' },
      { display: '+234 805 112 4117', tel: '+2348051124117' },
    ] as { display: string; tel: string }[],
  },
  services: [
    {
      label: 'Buy Vehicles',
      description: 'Explore a curated inventory and find a vehicle that fits your needs and lifestyle.',
    },
    {
      label: 'Sell Vehicles',
      description: 'Work with a professional team for a clear, comfortable selling experience.',
    },
    {
      label: 'Swap Vehicles',
      description: 'Exchange your current car for your next one through a straightforward process.',
    },
  ],
  achievements: [
    { value: '100%', label: 'Commitment to Comfort' },
    { value: 'RC 1710993', label: 'Registered Company' },
  ],
  hours: [
    { day: 'Monday – Friday', time: '8:00 AM – 6:00 PM' },
    { day: 'Saturday', time: '9:00 AM – 5:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
  social: [] as { label: string; href: string }[],
} as const;

export type SiteConfig = typeof siteConfig;
