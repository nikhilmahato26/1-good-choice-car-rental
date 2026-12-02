import type { ProcessStep, ServiceLocation, WhyChooseUsItem } from '../types';

export const WHY_CHOOSE_US_ITEMS: WhyChooseUsItem[] = [
  {
    id: 'multiple-vehicles',
    title: 'Multiple Vehicle Options',
    description:
      'Select from eight popular models spanning practical hatchbacks, refined sedans, and bold SUVs.',
    iconName: 'car',
  },
  {
    id: 'self-drive-convenience',
    title: 'Self-Drive Rental Convenience',
    description:
      'Take the wheel yourself and travel according to your own schedule and route preferences.',
    iconName: 'key',
  },
  {
    id: 'different-travel-needs',
    title: 'Cars for Different Travel Needs',
    description:
      'Compact choices for daily city errands alongside spacious SUVs suited for longer journeys.',
    iconName: 'compass',
  },
  {
    id: 'easy-enquiry',
    title: 'Easy Enquiry Process',
    description:
      'Share your preferred car, dates, and location quickly online and continue directly on WhatsApp.',
    iconName: 'clipboard',
  },
  {
    id: 'convenient-locations',
    title: 'Convenient Service Locations',
    description:
      'Self-drive rental enquiries welcomed across Chandigarh, Zirakpur, Panchkula and Mohali.',
    iconName: 'mapPin',
  },
  {
    id: 'direct-communication',
    title: 'Direct Customer Communication',
    description:
      'Speak or message directly with our team by phone, WhatsApp, or email to discuss arrangements.',
    iconName: 'phoneCall',
  },
];

export const SERVICE_LOCATIONS: ServiceLocation[] = [
  {
    id: 'chandigarh',
    name: 'Chandigarh',
    badge: 'Tricity Core',
    summary: 'Self-drive rental enquiries across Chandigarh sectors and connecting routes.',
  },
  {
    id: 'zirakpur',
    name: 'Zirakpur',
    badge: 'Highway Gateway',
    summary: 'Convenient self-drive rental enquiries for travellers starting from Zirakpur.',
  },
  {
    id: 'panchkula',
    name: 'Panchkula',
    badge: 'Foothills Corridor',
    summary: 'Self-drive car options available on enquiry for journeys around Panchkula.',
  },
  {
    id: 'mohali',
    name: 'Mohali',
    badge: 'Greater Mohali',
    summary: 'Explore hatchbacks, sedans, and SUVs on enquiry throughout Mohali.',
  },
];

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Choose Your Car',
    description:
      'Explore the available vehicle options and select the car that suits your plans.',
    iconName: 'carFront',
  },
  {
    number: '02',
    title: 'Share Your Details',
    description:
      'Send your preferred vehicle, rental dates and location through our enquiry form.',
    iconName: 'fileText',
  },
  {
    number: '03',
    title: 'Confirm Directly',
    description:
      'Connect with our team to discuss availability and rental arrangements.',
    iconName: 'messageSquareCheck',
  },
];
