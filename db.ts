
import { 
  User, UserPlan, Company, BusinessPlan, BusinessStatus, 
  Plan, Payment, PaymentStatus 
} from './types';

export const USERS_DB: User[] = [
  {
    id: 'u1',
    name: 'Bernardo Silva',
    email: 'bernardo@vivere.com',
    plan: UserPlan.PREMIUM,
    preferences: ['Vinícola', 'Natureza'],
    createdAt: '2023-10-01'
  }
];

export const COMPANIES_DB: Company[] = [
  {
    id: 'c1',
    businessName: 'Aurora Premium Group',
    email: 'contato@aurora.com',
    plan: BusinessPlan.PREMIUM,
    status: BusinessStatus.APPROVED,
    createdAt: '2023-01-15'
  }
];

export const PLANS_DB: Plan[] = [
  {
    id: 'p1',
    name: 'Explorer (Free)',
    price: 0,
    type: 'user',
    features: ['Busca básica', '3 favoritos']
  },
  {
    id: 'p2',
    name: 'Vivere Premium',
    price: 29.90,
    type: 'user',
    features: ['IA Avançada', 'Favoritos ilimitados', 'Acesso antecipado']
  },
  {
    id: 'p3',
    name: 'Business Essential',
    price: 149.00,
    type: 'company',
    features: ['1 Local', 'Dashboard básico']
  }
];

export const PAYMENTS_DB: Payment[] = [
  {
    id: 'pay1',
    entityId: 'u1',
    stripePaymentId: 'ch_3Nabc123',
    status: PaymentStatus.SUCCEEDED,
    amount: 29.90,
    date: '2023-11-01'
  }
];
