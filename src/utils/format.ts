import { siteConfig } from '@/config/site';
import type { Vehicle } from '@/types/vehicle';

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildVehicleWhatsAppUrl(vehicle: Vehicle): string {
  const message = `Hello Dan'alo Automobile, I am interested in ${vehicle.reference}. Kindly provide more details, price and availability.`;
  return buildWhatsAppUrl(siteConfig.contact.whatsapp, message);
}
