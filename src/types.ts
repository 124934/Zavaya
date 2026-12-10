export type Gender = 'women' | 'men';

export type WomenSubcategory = 'earrings' | 'necklaces' | 'rings' | 'bracelets' | 'glasses';
export type MenSubcategory = 'chains' | 'rings' | 'bracelets' | 'glasses';
export type Subcategory = WomenSubcategory | MenSubcategory;

export interface Product {
  id: string;
  name: string;
  gender: Gender;
  subcategory: Subcategory;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  hoverImage?: string;
  description: string;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isAffordable?: boolean;
  searchKeywords: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderForm {
  name: string;
  phone: string;
  address: string;
  city: string;
  notes: string;
}
