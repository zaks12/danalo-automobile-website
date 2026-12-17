import type { Vehicle } from '@/types/vehicle';
import { vehicles } from '@/data/vehicles';

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return vehicles.find((vehicle) => vehicle.slug === slug);
}

export function getFeaturedVehicles(limit?: number): Vehicle[] {
  return limit ? vehicles.slice(0, limit) : vehicles;
}

export function getLatestArrivals(limit?: number): Vehicle[] {
  return limit ? vehicles.slice(0, limit) : vehicles;
}

export function getRelatedVehicles(vehicle: Vehicle, limit = 3): Vehicle[] {
  return vehicles.filter((item) => item.id !== vehicle.id).slice(0, limit);
}
