import { Driver } from './types';

export const MOCK_DRIVERS: Driver[] = [
  {
    id: '1',
    firstName: 'Karim',
    lastName: 'Benali',
    rating: 4.9,
    ratePerHour: 150,
    imageUrl: 'https://picsum.photos/id/1005/200/200',
    isPro: true,
    location: 'Casablanca',
    bio: 'Professional driver with 10 years experience. Expert in luxury vehicles.',
    yearsExperience: 10,
    isLuxury: true,
    hasCar: false
  },
  {
    id: '2',
    firstName: 'Amina',
    lastName: 'El Fassi',
    rating: 4.7,
    ratePerHour: 250,
    imageUrl: 'https://picsum.photos/id/1011/200/200',
    isPro: false,
    location: 'Marrakech',
    bio: 'Friendly and punctual. I know every corner of the Red City.',
    yearsExperience: 4,
    isLuxury: false,
    hasCar: true,
    carModel: 'Renault Clio 5'
  },
  {
    id: '3',
    firstName: 'Youssef',
    lastName: 'Amrani',
    rating: 4.9,
    ratePerHour: 400,
    imageUrl: 'https://picsum.photos/id/1012/200/200',
    isPro: true,
    location: 'Rabat',
    bio: 'Former embassy driver. Discreet, safe, and professional.',
    yearsExperience: 15,
    isLuxury: true,
    hasCar: true,
    carModel: 'Mercedes E-Class 2022'
  },
  {
    id: '4',
    firstName: 'Omar',
    lastName: 'Khattab',
    rating: 4.5,
    ratePerHour: 100,
    imageUrl: 'https://picsum.photos/id/1025/200/200',
    isPro: false,
    location: 'Tangier',
    bio: 'Reliable driver for your daily commutes or city tours.',
    yearsExperience: 3,
    isLuxury: false,
    hasCar: false
  },
  {
    id: '5',
    firstName: 'Layla',
    lastName: 'Mansouri',
    rating: 4.9,
    ratePerHour: 180,
    imageUrl: 'https://picsum.photos/id/342/200/200',
    isPro: true,
    location: 'Casablanca',
    bio: 'Specialized in long-distance travel and VIP transport.',
    yearsExperience: 8,
    isLuxury: true,
    hasCar: false
  },
  {
    id: '6',
    firstName: 'Hassan',
    lastName: 'Ouazzani',
    rating: 4.2,
    ratePerHour: 180,
    imageUrl: 'https://picsum.photos/id/237/200/200',
    isPro: false,
    location: 'Fes',
    bio: 'Calm driver, perfect for navigating the old medina surroundings.',
    yearsExperience: 2,
    isLuxury: false,
    hasCar: true,
    carModel: 'Dacia Logan'
  }
];

export const APP_NAME = "JoDriver";
export const CURRENCY = "MAD";
