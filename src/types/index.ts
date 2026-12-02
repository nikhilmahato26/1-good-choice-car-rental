export type VehicleCategory =
  | 'Sedan'
  | 'SUV'
  | 'Premium SUV'
  | 'Lifestyle SUV'
  | 'Premium Hatchback'
  | 'Hatchback'
  | 'Compact SUV';

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  category: VehicleCategory;
  filterGroup: 'Sedan' | 'Hatchback' | 'SUV';
  description: string;
  image: string;
  imageAlt: string;
}

export interface ServiceLocation {
  id: string;
  name: string;
  badge: string;
  summary: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: 'car' | 'key' | 'compass' | 'clipboard' | 'mapPin' | 'phoneCall';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: 'carFront' | 'fileText' | 'messageSquareCheck';
}

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface RentalEnquiryFormValues {
  fullName: string;
  phoneNumber: string;
  preferredCar: string;
  pickupLocation: string;
  startDate: string;
  endDate: string;
  additionalRequirements?: string;
}
