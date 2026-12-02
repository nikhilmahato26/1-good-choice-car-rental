import type { NavItem } from '../types';

export const BUSINESS_CONFIG = {
  name: '1 Good Choice Car Rental',
  wordmark: '1 GOOD CHOICE CAR RENTAL',
  shortTag: 'SELF-DRIVE CAR RENTALS',
  tagline: 'Drive Your Way. Make Every Journey Count.',
  businessType: 'Self-drive car rentals',
  canonicalUrl: 'https://1goodchoicecarrental.com/',
  email: 'shharsh0011@gmail.com',
  instagram: {
    handle: '@good_choicecarrental',
    url: 'https://www.instagram.com/good_choicecarrental?fqnt=MWV1NjIycHVwNDNzYw%3D%3D&utm_source=qr',
  },
  phones: {
    primary: {
      display: '+91 9416033717',
      tel: '+919416033717',
      whatsappNumber: '919416033717',
    },
    secondary: {
      display: '+91 8708885130',
      tel: '+918708885130',
      whatsappNumber: '918708885130',
    },
  },
  serviceAreas: ['Chandigarh', 'Zirakpur', 'Panchkula', 'Mohali'] as const,
  serviceAreaText: 'Chandigarh, Zirakpur, Panchkula and Mohali',
  defaultWhatsAppMessage:
    'Hello 1 Good Choice Car Rental, I would like to enquire about your self-drive car rental service.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'Our Cars', href: '#cars', sectionId: 'cars' },
  { label: 'Why Choose Us', href: '#why-choose-us', sectionId: 'why-choose-us' },
  { label: 'Locations', href: '#locations', sectionId: 'locations' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];
