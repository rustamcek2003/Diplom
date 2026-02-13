
export interface Product {
  id: number;
  title: string;
  currentPrice: string;
  oldPrice: string;
  installment: string;
  rating: number;
  reviews: number;
  imageUrl: string;
  isFavorite: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}
