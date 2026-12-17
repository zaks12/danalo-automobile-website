export interface VehicleImage {
  src: string;
  alt: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  reference: string;
  description: string;
  images: VehicleImage[];
}
