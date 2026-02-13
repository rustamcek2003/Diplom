
import { Product, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Asosiy', href: '#' },
  { label: 'Milliy Liboslar', href: '#' },
  { label: 'O‘ymakorlik Buyumlari', href: '#' },
  { label: 'Aloqa', href: '#' },
  { label: 'Blog', href: '#' },
];

export const MOCK_PRODUCTS: Product[] = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  title: 'Ayollar sviteri, oq bluzka, kamar, ayollar uchun standart o\'lchamda',
  currentPrice: '178 480',
  oldPrice: '194 000',
  installment: '13 741 so\'m/oyiga',
  rating: 5.0,
  reviews: 13,
  imageUrl: `https://picsum.photos/seed/${i + 50}/400/500`,
  isFavorite: false,
}));
