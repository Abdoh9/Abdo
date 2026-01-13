
export enum Category {
  LAPTOPS = 'Laptops',
  PHONES = 'Phones',
  ACCESSORIES = 'Accessories',
  MONITORS = 'Monitors'
}

export interface Address {
  street: string;
  city: string;
  zip: string;
  country?: string;
}

export interface SavedCard {
  id: string;
  last4: string;
  brand: 'visa' | 'mastercard';
  expiry: string;
  holderName: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  shippingMethod: string;
}

export interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  avatar: string;
  joinedAt: string;
  address?: Address;
  orders: Order[];
  savedCards?: SavedCard[];
}

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  description: string;
  category: Category;
  image: string; // Primary image for listings
  imageUrls: string[]; // Additional gallery images
  specs: {
    cpu?: string;
    ram?: string;
    storage?: string;
    screen?: string;
  };
  isNew?: boolean;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ShippingOption {
  id: string;
  name: string;
  price: number;
  description: string;
  estimatedDays: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
