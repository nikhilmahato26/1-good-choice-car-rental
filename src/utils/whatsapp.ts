import { BUSINESS_CONFIG } from '../config/business';
import type { RentalEnquiryFormValues } from '../types';

export function buildWhatsAppUrl(message: string): string {
  const digits = BUSINESS_CONFIG.phones.primary.whatsappNumber;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildVehicleEnquiryMessage(vehicleName: string): string {
  return `Hello ${BUSINESS_CONFIG.name}, I would like to enquire about renting the ${vehicleName} on a self-drive basis.`;
}

export function buildLocationEnquiryMessage(locationName: string): string {
  return `Hello ${BUSINESS_CONFIG.name}, I would like to enquire about self-drive car rental availability in ${locationName}.`;
}

export function buildRentalEnquiryMessage(values: RentalEnquiryFormValues): string {
  const lines = [
    `Hello ${BUSINESS_CONFIG.name}, I would like to submit a self-drive rental enquiry:`,
    '',
    `Full Name: ${values.fullName.trim()}`,
    `Phone Number: ${values.phoneNumber.trim()}`,
    `Preferred Car: ${values.preferredCar}`,
    `Pickup Location: ${values.pickupLocation}`,
    `Rental Start Date: ${values.startDate}`,
    `Rental End Date: ${values.endDate}`,
  ];

  const notes = values.additionalRequirements?.trim();
  if (notes) {
    lines.push(`Additional Requirements: ${notes}`);
  }

  return lines.join('\n');
}
