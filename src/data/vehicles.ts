import hyundaiVernaImg from '../assets/cars/hyundai-verna.webp';
import mahindraScorpioNImg from '../assets/cars/mahindra-scorpio-n.webp';
import toyotaFortunerImg from '../assets/cars/toyota-fortuner.webp';
import mahindraTharImg from '../assets/cars/mahindra-thar.webp';
import marutiBalenoImg from '../assets/cars/maruti-suzuki-baleno.webp';
import hyundaiI20Img from '../assets/cars/hyundai-i20.webp';
import marutiSwiftImg from '../assets/cars/maruti-suzuki-swift.webp';
import marutiFronxImg from '../assets/cars/maruti-suzuki-fronx.webp';
import type { Vehicle } from '../types';

export const VEHICLES: Vehicle[] = [
  {
    id: 'hyundai-verna',
    slug: 'hyundai-verna',
    name: 'Hyundai Verna',
    category: 'Sedan',
    filterGroup: 'Sedan',
    description:
      'Enjoy a stylish and comfortable driving experience with the Hyundai Verna.',
    image: hyundaiVernaImg,
    imageAlt: 'Hyundai Verna sedan representative vehicle view for self-drive rental',
  },
  {
    id: 'mahindra-scorpio-n',
    slug: 'mahindra-scorpio-n',
    name: 'Mahindra Scorpio N',
    category: 'SUV',
    filterGroup: 'SUV',
    description:
      'A bold SUV option for those who prefer a commanding road presence.',
    image: mahindraScorpioNImg,
    imageAlt: 'Mahindra Scorpio N SUV representative vehicle view for self-drive rental',
  },
  {
    id: 'toyota-fortuner',
    slug: 'toyota-fortuner',
    name: 'Toyota Fortuner',
    category: 'Premium SUV',
    filterGroup: 'SUV',
    description:
      'A premium SUV choice for spacious and confident journeys.',
    image: toyotaFortunerImg,
    imageAlt: 'Toyota Fortuner premium SUV representative vehicle view for self-drive rental',
  },
  {
    id: 'mahindra-thar',
    slug: 'mahindra-thar',
    name: 'Mahindra Thar',
    category: 'Lifestyle SUV',
    filterGroup: 'SUV',
    description:
      'For drivers looking for a distinctive SUV experience and adventurous journeys.',
    image: mahindraTharImg,
    imageAlt: 'Mahindra Thar lifestyle SUV representative vehicle view for self-drive rental',
  },
  {
    id: 'maruti-suzuki-baleno',
    slug: 'maruti-suzuki-baleno',
    name: 'Maruti Suzuki Baleno',
    category: 'Premium Hatchback',
    filterGroup: 'Hatchback',
    description:
      'A practical and comfortable choice for everyday driving.',
    image: marutiBalenoImg,
    imageAlt: 'Maruti Suzuki Baleno premium hatchback representative vehicle view for self-drive rental',
  },
  {
    id: 'hyundai-i20',
    slug: 'hyundai-i20',
    name: 'Hyundai i20',
    category: 'Premium Hatchback',
    filterGroup: 'Hatchback',
    description:
      'A stylish hatchback option for convenient city travel.',
    image: hyundaiI20Img,
    imageAlt: 'Hyundai i20 premium hatchback representative vehicle view for self-drive rental',
  },
  {
    id: 'maruti-suzuki-swift',
    slug: 'maruti-suzuki-swift',
    name: 'Maruti Suzuki Swift',
    category: 'Hatchback',
    filterGroup: 'Hatchback',
    description:
      'A compact and versatile choice for everyday journeys.',
    image: marutiSwiftImg,
    imageAlt: 'Maruti Suzuki Swift hatchback representative vehicle view for self-drive rental',
  },
  {
    id: 'maruti-suzuki-fronx',
    slug: 'maruti-suzuki-fronx',
    name: 'Maruti Suzuki Fronx',
    category: 'Compact SUV',
    filterGroup: 'SUV',
    description:
      'A modern crossover-style option for comfortable everyday driving.',
    image: marutiFronxImg,
    imageAlt: 'Maruti Suzuki Fronx compact SUV representative vehicle view for self-drive rental',
  },
];

export const ENQUIRY_CAR_OPTIONS = [
  ...VEHICLES.map((v) => v.name),
  'Any Available Car',
] as const;

export const ENQUIRY_LOCATION_OPTIONS = [
  'Chandigarh',
  'Zirakpur',
  'Panchkula',
  'Mohali',
  'Other',
] as const;
