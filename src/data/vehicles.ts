import type { Vehicle, VehicleType } from '@/types/vehicle';

export const vehicleTypeCategories: {
  type: VehicleType;
  label: string;
  description: string;
  image: string;
  alt: string;
}[] = [
  {
    type: 'SUV',
    label: 'SUVs',
    description: 'Spacious, versatile, and ready for any terrain.',
    image:
      'https://images.pexels.com/photos/39029868/pexels-photo-39029868.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Luxury SUV parked in front of a modern building',
  },
  {
    type: 'Sedan',
    label: 'Sedans',
    description: 'Comfortable and refined for everyday driving.',
    image:
      'https://images.pexels.com/photos/14730671/pexels-photo-14730671.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Elegant luxury sedan parked in an urban car park',
  },
  {
    type: 'Coupe',
    label: 'Coupes',
    description: 'Sleek two-door styling with sporty character.',
    image:
      'https://images.pexels.com/photos/9028761/pexels-photo-9028761.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Black sports car parked in a dimly lit garage',
  },
  {
    type: 'Truck',
    label: 'Trucks & Pickups',
    description: 'Durable and capable for work and adventure.',
    image:
      'https://images.pexels.com/photos/18864421/pexels-photo-18864421.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Pickup truck in an open landscape',
  },
  {
    type: 'Hatchback',
    label: 'Hatchbacks',
    description: 'Compact, efficient, and easy to park.',
    image:
      'https://images.pexels.com/photos/14463716/pexels-photo-14463716.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Compact car on an urban street',
  },
  {
    type: 'Luxury',
    label: 'Luxury Vehicles',
    description: 'Premium comfort and refined craftsmanship.',
    image:
      'https://images.pexels.com/photos/549362/pexels-photo-549362.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Detail of a luxury car grille and headlight',
  },
];

export const heroImage = {
  src: 'https://images.pexels.com/photos/20249734/pexels-photo-20249734.jpeg?auto=compress&cs=tinysrgb&w=1920',
  alt: 'Elegant black luxury SUV in a contemporary concrete structure',
};

export const showroomImage = {
  src: 'https://images.pexels.com/photos/18029637/pexels-photo-18029637.jpeg?auto=compress&cs=tinysrgb&w=1200',
  alt: 'Row of luxury cars at an outdoor showroom',
};

export const interiorImage = {
  src: 'https://images.pexels.com/photos/27692895/pexels-photo-27692895.jpeg?auto=compress&cs=tinysrgb&w=1200',
  alt: 'Interior of a luxury car featuring steering wheel and dashboard',
};

export const vehicles: Vehicle[] = [
  {
    id: '1',
    slug: 'mercedes-benz-gle-350-2020',
    make: 'Mercedes-Benz',
    model: 'GLE 350',
    year: 2020,
    price: 55000000,
    mileage: 0,
    transmission: 'Not specified',
    fuelType: 'Not specified',
    engineCapacity: 'Not specified',
    bodyType: 'SUV',
    exteriorColor: 'Not specified',
    interiorColor: 'Not specified',
    condition: 'Not specified',
    description:
      '2020 Mercedes-Benz GLE 350. Contact Dan\'alo Automobile Ltd. for pricing and further vehicle details.',
    features: [],
    images: [
      {
        src: 'https://images.pexels.com/photos/36548466/pexels-photo-36548466.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: '2020 Mercedes-Benz GLE 350',
      },
      {
        src: interiorImage.src,
        alt: 'Interior of the 2020 Mercedes-Benz GLE 350',
      },
    ],
    featured: true,
    latestArrival: true,
    availability: 'Available',
    type: 'SUV',
  },
  {
    id: '2',
    slug: 'toyota-camry-2019',
    make: 'Toyota',
    model: 'Camry',
    year: 2019,
    price: 22000000,
    mileage: 0,
    transmission: 'Not specified',
    fuelType: 'Not specified',
    engineCapacity: 'Not specified',
    bodyType: 'Sedan',
    exteriorColor: 'Not specified',
    interiorColor: 'Not specified',
    condition: 'Not specified',
    description:
      '2019 Toyota Camry. Contact Dan\'alo Automobile Ltd. for pricing and further vehicle details.',
    features: [],
    images: [
      {
        src: 'https://images.pexels.com/photos/27659273/pexels-photo-27659273.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: '2019 Toyota Camry',
      },
      {
        src: interiorImage.src,
        alt: 'Interior of the 2019 Toyota Camry',
      },
    ],
    featured: true,
    latestArrival: true,
    availability: 'Available',
    type: 'Sedan',
  },
  {
    id: '3',
    slug: 'toyota-highlander-platinum-2023',
    make: 'Toyota',
    model: 'Highlander Platinum',
    year: 2023,
    price: 29000000,
    mileage: 0,
    transmission: 'Not specified',
    fuelType: 'Not specified',
    engineCapacity: 'Not specified',
    bodyType: 'SUV',
    exteriorColor: 'Not specified',
    interiorColor: 'Not specified',
    condition: 'Not specified',
    description:
      '2023 Toyota Highlander Platinum. Contact Dan\'alo Automobile Ltd. for pricing and further vehicle details.',
    features: [],
    images: [
      {
        src: 'https://images.pexels.com/photos/11558251/pexels-photo-11558251.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: '2023 Toyota Highlander Platinum',
      },
      {
        src: interiorImage.src,
        alt: 'Interior of the 2023 Toyota Highlander Platinum',
      },
    ],
    featured: true,
    latestArrival: true,
    availability: 'Available',
    type: 'SUV',
  },
  {
    id: '4',
    slug: 'lexus-es-350-limited-2016',
    make: 'Lexus',
    model: 'ES 350 Limited',
    year: 2016,
    price: 24000000,
    mileage: 0,
    transmission: 'Not specified',
    fuelType: 'Not specified',
    engineCapacity: 'Not specified',
    bodyType: 'Sedan',
    exteriorColor: 'Not specified',
    interiorColor: 'Not specified',
    condition: 'Not specified',
    description:
      '2016 Lexus ES 350 Limited. Contact Dan\'alo Automobile Ltd. for pricing and further vehicle details.',
    features: [],
    images: [
      {
        src: 'https://images.pexels.com/photos/14730671/pexels-photo-14730671.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: '2016 Lexus ES 350 Limited',
      },
      {
        src: interiorImage.src,
        alt: 'Interior of the 2016 Lexus ES 350 Limited',
      },
    ],
    featured: true,
    latestArrival: true,
    availability: 'Available',
    type: 'Luxury',
  },
  {
    id: '5',
    slug: 'mercedes-benz-gle-53-amg-2020',
    make: 'Mercedes-Benz',
    model: 'GLE 53 AMG',
    year: 2020,
    price: 100000000,
    mileage: 0,
    transmission: 'Not specified',
    fuelType: 'Not specified',
    engineCapacity: 'Not specified',
    bodyType: 'SUV',
    exteriorColor: 'Not specified',
    interiorColor: 'Not specified',
    condition: 'Not specified',
    description:
      '2020 Mercedes-Benz GLE 53 AMG. Contact Dan\'alo Automobile Ltd. for pricing and further vehicle details.',
    features: [],
    images: [
      {
        src: 'https://images.pexels.com/photos/20249734/pexels-photo-20249734.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: '2020 Mercedes-Benz GLE 53 AMG',
      },
      {
        src: interiorImage.src,
        alt: 'Interior of the 2020 Mercedes-Benz GLE 53 AMG',
      },
    ],
    featured: true,
    latestArrival: true,
    availability: 'Available',
    type: 'SUV',
  },
  {
    id: '6',
    slug: 'toyota-highlander-limited-2018',
    make: 'Toyota',
    model: 'Highlander Limited',
    year: 2018,
    price: 29000000,
    mileage: 0,
    transmission: 'Not specified',
    fuelType: 'Not specified',
    engineCapacity: 'Not specified',
    bodyType: 'SUV',
    exteriorColor: 'Not specified',
    interiorColor: 'Not specified',
    condition: 'Not specified',
    description:
      '2018 Toyota Highlander Limited. Contact Dan\'alo Automobile Ltd. for pricing and further vehicle details.',
    features: [],
    images: [
      {
        src: 'https://images.pexels.com/photos/37025272/pexels-photo-37025272.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: '2018 Toyota Highlander Limited',
      },
      {
        src: interiorImage.src,
        alt: 'Interior of the 2018 Toyota Highlander Limited',
      },
    ],
    featured: true,
    latestArrival: true,
    availability: 'Available',
    type: 'SUV',
  },
  {
    id: '7',
    slug: 'lexus-es-350-2014',
    make: 'Lexus',
    model: 'ES 350',
    year: 2014,
    price: 18500000,
    mileage: 0,
    transmission: 'Not specified',
    fuelType: 'Not specified',
    engineCapacity: 'Not specified',
    bodyType: 'Sedan',
    exteriorColor: 'Not specified',
    interiorColor: 'Not specified',
    condition: 'Not specified',
    description:
      '2014 Lexus ES 350. Contact Dan\'alo Automobile Ltd. for pricing and further vehicle details.',
    features: [],
    images: [
      {
        src: 'https://images.pexels.com/photos/16288341/pexels-photo-16288341.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: '2014 Lexus ES 350',
      },
      {
        src: interiorImage.src,
        alt: 'Interior of the 2014 Lexus ES 350',
      },
    ],
    featured: true,
    latestArrival: true,
    availability: 'Available',
    type: 'Luxury',
  },
  {
    id: '8',
    slug: 'mercedes-benz-c450-2016',
    make: 'Mercedes-Benz',
    model: 'C450',
    year: 2016,
    price: 32000000,
    mileage: 0,
    transmission: 'Not specified',
    fuelType: 'Not specified',
    engineCapacity: 'Not specified',
    bodyType: 'Sedan',
    exteriorColor: 'Not specified',
    interiorColor: 'Not specified',
    condition: 'Not specified',
    description:
      '2016 Mercedes-Benz C450. Contact Dan\'alo Automobile Ltd. for pricing and further vehicle details.',
    features: [],
    images: [
      {
        src: 'https://images.pexels.com/photos/27258880/pexels-photo-27258880.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: '2016 Mercedes-Benz C450',
      },
      {
        src: interiorImage.src,
        alt: 'Interior of the 2016 Mercedes-Benz C450',
      },
    ],
    featured: true,
    latestArrival: true,
    availability: 'Available',
    type: 'Luxury',
  },
];
