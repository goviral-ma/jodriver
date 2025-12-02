export interface Driver {
  id: string;
  firstName: string;
  lastName: string;
  rating: number; // 0 to 5
  ratePerHour: number; // In MAD (Moroccan Dirham)
  imageUrl: string;
  isPro: boolean;
  location: string;
  bio: string;
  yearsExperience: number;
  // New features
  isLuxury: boolean; // For the luxury section
  hasCar: boolean; // For driver + car service
  carModel?: string; // e.g. "Mercedes E-Class 2023"
}

export interface User {
  id: string;
  name: string;
  email: string;
  photoUrl: string;
}

export type ViewState = 'landing' | 'auth' | 'dashboard';
export type Language = 'en' | 'fr' | 'ar';
