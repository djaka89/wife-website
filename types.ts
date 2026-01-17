
export type Language = 'ru' | 'en';

export interface Product {
  id: string;
  name: { ru: string; en: string };
  category: 'Abaya' | 'Hijab' | 'Dress' | 'Outerwear' | 'Prayer' | 'Accessories';
  price: number;
  description: { ru: string; en: string };
  image: string;
  colors: string[];
  isNew?: boolean;
  isBestseller?: boolean;
}

export interface CartItem extends Omit<Product, 'name' | 'description'> {
  name: string;
  description: string;
  quantity: number;
  selectedColor: string;
}

export type Page = 'home' | 'shop' | 'stylist' | 'about' | 'reviews' | 'contacts' | 'tryon';

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  content: { ru: string; en: string };
  rating: number;
  date: string;
}
