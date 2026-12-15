import { siteConfig } from '@/config/site';
import type { Vehicle } from '@/types/vehicle';

export function formatPrice(price: number): string {
  const formatted = new Intl.NumberFormat(siteConfig.currency.locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
  return `${siteConfig.currency.symbol}${formatted}`;
}

export function formatMileage(mileage: number): string {
  if (mileage <= 0) return 'Not provided';

  const formatted = new Intl.NumberFormat(siteConfig.currency.locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(mileage);

  return `${formatted} km`;
}
export function formatVehicleLabel(vehicle: Vehicle): string {
  return `${vehicle.make} ${vehicle.model}`;
}

export function formatVehicleTitle(vehicle: Vehicle): string {
  return `${vehicle.make} ${vehicle.model} ${vehicle.year}`;
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildVehicleWhatsAppUrl(vehicle: Vehicle): string {
  const message = `Hello, I am interested in the ${formatVehicleTitle(vehicle)} listed at ${formatPrice(
    vehicle.price
  )}. Please share more information.`;
  return buildWhatsAppUrl(siteConfig.contact.whatsapp, message);
}
