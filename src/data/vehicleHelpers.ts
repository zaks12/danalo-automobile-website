import type { Vehicle, VehicleType } from '@/types/vehicle';
import { vehicles } from '@/data/vehicles';

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return vehicles.find((v) => v.slug === slug);
}

export function getFeaturedVehicles(limit?: number): Vehicle[] {
  const featured = vehicles.filter((v) => v.featured);
  return limit ? featured.slice(0, limit) : featured;
}

export function getLatestArrivals(limit?: number): Vehicle[] {
  const latest = vehicles.filter((v) => v.latestArrival);
  return limit ? latest.slice(0, limit) : latest;
}

export function getRelatedVehicles(vehicle: Vehicle, limit = 3): Vehicle[] {
  return vehicles
    .filter(
      (v) =>
        v.id !== vehicle.id &&
        (v.make === vehicle.make || v.type === vehicle.type)
    )
    .slice(0, limit);
}

export function getAllMakes(): string[] {
  return Array.from(new Set(vehicles.map((v) => v.make))).sort();
}

export function getAllModels(): string[] {
  return Array.from(new Set(vehicles.map((v) => v.model))).sort();
}

export function getModelsForMake(make: string): string[] {
  return Array.from(
    new Set(vehicles.filter((v) => v.make === make).map((v) => v.model))
  ).sort();
}

export function getVehicleTypes(): VehicleType[] {
  return Array.from(new Set(vehicles.map((v) => v.type)));
}

export function getPriceRange(): { min: number; max: number } {
  const prices = vehicles.map((v) => v.price);

  return {
    min: Math.min(...prices),
    max: 800000000,
  };
}

export function getYearRange(): { min: number; max: number } {
  const years = vehicles.map((v) => v.year);
  return { min: Math.min(...years), max: Math.max(...years) };
}

export function getTransmissions(): string[] {
  return Array.from(new Set(vehicles.map((v) => v.transmission))).sort();
}

export function getFuelTypes(): string[] {
  return Array.from(new Set(vehicles.map((v) => v.fuelType))).sort();
}

export function getConditions(): string[] {
  return Array.from(new Set(vehicles.map((v) => v.condition))).sort();
}
