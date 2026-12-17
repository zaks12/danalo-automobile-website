import type { Vehicle } from '@/types/vehicle';

const imagePath = (fileName: string, reference: string): { src: string; alt: string } => ({
  src: `/images/${fileName}`,
  alt: `${reference} photograph`,
});

export const heroImage = {
  src: '/images/IMG-20261217-WA0095.jpg',
  alt: 'Vehicle from the Dan\'alo Automobile catalogue',
};

export const showroomImage = {
  src: '/images/IMG-20261217-WA0015.jpg',
  alt: 'Vehicle from the Dan\'alo Automobile catalogue',
};

export const interiorImage = {
  src: '/images/IMG-20261217-WA0099.jpg',
  alt: 'Vehicle interior from the Dan\'alo Automobile catalogue',
};

const createVehicle = (number: number, fileNames: string[]): Vehicle => {
  const reference = `Vehicle #${String(number).padStart(3, '0')}`;

  return {
    id: String(number),
    slug: `vehicle-${String(number).padStart(3, '0')}`,
    reference,
    description:
      'This catalogue listing is available for enquiry. Contact Dan\'alo Automobile Ltd. for confirmed details, price and availability.',
    images: fileNames.map((fileName) => imagePath(fileName, reference)),
  };
};

export const vehicles: Vehicle[] = [
  createVehicle(1, ['IMG-20261217-WA0006.jpg', 'IMG-20261217-WA0007.jpg']),
  createVehicle(2, ['IMG-20261217-WA0008.jpg']),
  createVehicle(3, ['IMG-20261217-WA0010.jpg']),
  createVehicle(4, ['IMG-20261217-WA0011.jpg']),
  createVehicle(5, ['IMG-20261217-WA0013.jpg']),
  createVehicle(6, ['IMG-20261217-WA0015.jpg']),
  createVehicle(7, ['IMG-20261217-WA0024.jpg']),
  createVehicle(8, ['IMG-20261217-WA0027.jpg']),
  createVehicle(9, ['IMG-20261217-WA0029.jpg']),
  createVehicle(10, ['IMG-20261217-WA0051.jpg']),
  createVehicle(11, ['IMG-20261217-WA0054.jpg', 'IMG-20261217-WA0066.jpg']),
  createVehicle(12, ['IMG-20261217-WA0067.jpg']),
  createVehicle(13, ['IMG-20261217-WA0069.jpg']),
  createVehicle(14, ['IMG-20261217-WA0078.jpg']),
  createVehicle(15, ['IMG-20261217-WA0080.jpg', 'IMG-20261217-WA0082.jpg']),
  createVehicle(16, ['IMG-20261217-WA0081.jpg']),
  createVehicle(17, ['IMG-20261217-WA0083.jpg']),
  createVehicle(18, ['IMG-20261217-WA0087.jpg']),
  createVehicle(19, ['IMG-20261217-WA0089.jpg']),
  createVehicle(20, ['IMG-20261217-WA0090.jpg']),
  createVehicle(21, [
    'IMG-20261217-WA0094.jpg',
    'IMG-20261217-WA0097.jpg',
    'IMG-20261217-WA0099.jpg',
  ]),
  createVehicle(22, ['IMG-20261217-WA0095.jpg', 'IMG-20261217-WA0096.jpg']),
  createVehicle(23, ['IMG-20261217-WA0098.jpg']),
];
