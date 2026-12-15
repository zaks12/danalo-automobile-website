export type VehicleType =
  | 'SUV'
  | 'Sedan'
  | 'Coupe'
  | 'Truck'
  | 'Hatchback'
  | 'Luxury';

export type Transmission = 'Automatic' | 'Manual' | 'Not specified';

export type FuelType =
  | 'Petrol'
  | 'Diesel'
  | 'Hybrid'
  | 'Electric'
  | 'Not specified';

export type Drivetrain = 'AWD' | 'FWD' | 'RWD' | '4WD';

export type Condition =
  | 'New'
  | 'Foreign Used'
  | 'Nigerian Used'
  | 'Not specified';

export type Availability = 'Available' | 'Reserved' | 'Sold';

export interface VehicleImage {
  src: string;
  alt: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  transmission: Transmission;
  fuelType: FuelType;
  engineCapacity: string;
  bodyType: string;
  exteriorColor: string;
  interiorColor: string;
  condition: Condition;
  drivetrain?: Drivetrain;
  description: string;
  features: string[];
  images: VehicleImage[];
  featured: boolean;
  latestArrival: boolean;
  availability: Availability;
  type: VehicleType;
}