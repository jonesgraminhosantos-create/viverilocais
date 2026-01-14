
export enum UserPlan {
  FREE = 'free',
  PREMIUM = 'premium'
}

export enum BusinessStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  SUSPENDED = 'suspended'
}

export enum PaymentStatus {
  SUCCEEDED = 'succeeded',
  PENDING = 'pending',
  FAILED = 'failed'
}

export interface User {
  id: string;
  name: string;
  email: string;
  plan: UserPlan;
  preferences: string[];
  createdAt: string;
}

export interface Company {
  id: string;
  businessName: string;
  email: string;
  plan: BusinessPlan;
  status: BusinessStatus;
  createdAt: string;
}

export interface Place {
  id: string;
  name: string;
  category: ExperienceCategory;
  styles: ExperienceStyle[];
  city: string;
  region: string;
  images: string[];
  emotionalDescription: string;
  fullDescription: string;
  bestTime: string;
  idealFor: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  rating: number;
  isPremium: boolean;
  companyId: string;
  isFeatured: boolean;
  contact?: string;
}

export interface Favorite {
  id: string;
  userId: string;
  placeId: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  type: 'user' | 'company';
  features: string[];
}

export interface Payment {
  id: string;
  entityId: string; // User ID or Company ID
  stripePaymentId: string;
  status: PaymentStatus;
  amount: number;
  date: string;
}

export interface Admin {
  id: string;
  email: string;
  permissions: string[];
}

export enum ExperienceCategory {
  WINERY = 'Vinícola',
  RESTAURANT = 'Gastronomia',
  HOTEL = 'Hospedagem',
  CAFE = 'Café',
  OUTDOOR = 'Natureza',
  EVENT = 'Evento'
}

export enum ExperienceStyle {
  ROMANTIC = 'Romântico',
  SOPHISTICATED = 'Sofisticado',
  FAMILY = 'Familiar',
  QUIET = 'Tranquilo',
  WORK = 'Trabalho',
  SOCIAL = 'Social'
}

export enum BusinessPlan {
  ESSENTIAL = 'Essencial',
  HIGHLIGHT = 'Destaque',
  PREMIUM = 'Premium'
}

export interface SearchIntent {
  location?: string;
  category?: ExperienceCategory;
  style?: ExperienceStyle;
  moment?: string;
  originalQuery: string;
}
