
import { Place, ExperienceCategory, ExperienceStyle } from './types';

export const MOCK_PLACES: Place[] = [
  {
    id: '1',
    name: 'Vinícola Aurora Premium',
    category: ExperienceCategory.WINERY,
    styles: [ExperienceStyle.SOPHISTICATED, ExperienceStyle.QUIET],
    city: 'Bento Gonçalves',
    region: 'Vale dos Vinhedos',
    images: [
      'https://picsum.photos/seed/winery1/800/600',
      'https://picsum.photos/seed/winery2/800/600'
    ],
    emotionalDescription: 'Ideal para um pôr do sol inesquecível entre as parreiras.',
    fullDescription: 'Uma experiência imersiva na tradição vinícola brasileira com um toque de modernidade. Oferecemos degustações exclusivas em caves históricas.',
    bestTime: 'Fim de tarde (16h às 19h)',
    idealFor: 'Casais e entusiastas de vinhos finos',
    location: {
      lat: -29.173,
      lng: -51.518,
      address: 'Rua das Videiras, 1000 - Vale dos Vinhedos'
    },
    rating: 4.9,
    isPremium: true,
    // Added missing companyId and isFeatured
    companyId: 'c1',
    isFeatured: true,
    contact: '+55 54 99999-9999'
  },
  {
    id: '2',
    name: 'Caffè Elegance',
    category: ExperienceCategory.CAFE,
    styles: [ExperienceStyle.WORK, ExperienceStyle.SOPHISTICATED],
    city: 'Porto Alegre',
    region: 'Moinhos de Vento',
    images: [
      'https://picsum.photos/seed/cafe1/800/600',
      'https://picsum.photos/seed/cafe2/800/600'
    ],
    emotionalDescription: 'Um café elegante perfeito para produtividade e bons encontros.',
    fullDescription: 'Ambiente climatizado, Wi-Fi de alta velocidade e grãos selecionados do sul de Minas. A arquitetura clássica convida à concentração.',
    bestTime: 'Tardes de semana',
    idealFor: 'Profissionais liberais e reuniões discretas',
    location: {
      lat: -30.027,
      lng: -51.201,
      address: 'Rua Padre Chagas, 450'
    },
    rating: 4.8,
    isPremium: true,
    // Added missing companyId and isFeatured
    companyId: 'c1',
    isFeatured: false
  },
  {
    id: '3',
    name: 'Restaurante Terraço',
    category: ExperienceCategory.RESTAURANT,
    styles: [ExperienceStyle.ROMANTIC, ExperienceStyle.SOPHISTICATED],
    city: 'Gramado',
    region: 'Centro',
    images: [
      'https://picsum.photos/seed/rest1/800/600',
      'https://picsum.photos/seed/rest2/800/600'
    ],
    emotionalDescription: 'A melhor vista da Serra Gaúcha acompanhada de alta gastronomia.',
    fullDescription: 'Cozinha autoral que valoriza ingredientes locais com técnicas internacionais. Deck aquecido e carta de vinhos premiada.',
    bestTime: 'Sábados à noite',
    idealFor: 'Jantares comemorativos e pedidos de casamento',
    location: {
      lat: -29.374,
      lng: -50.876,
      address: 'Av. Borges de Medeiros, 2300'
    },
    rating: 5.0,
    isPremium: true,
    // Added missing companyId and isFeatured
    companyId: 'c1',
    isFeatured: true
  }
];

export const CHIPS = [
  { label: 'Vinícolas', value: ExperienceCategory.WINERY },
  { label: 'Romântico', value: ExperienceStyle.ROMANTIC },
  { label: 'Natureza', value: ExperienceCategory.OUTDOOR },
  { label: 'Fim de semana', value: 'weekend' },
  { label: 'Gastronomia', value: ExperienceCategory.RESTAURANT }
];
