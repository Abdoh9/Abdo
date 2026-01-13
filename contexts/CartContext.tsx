import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, ShippingOption } from '../types';
import { SHIPPING_OPTIONS } from '../constants';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  selectedShipping: ShippingOption;
  setSelectedShipping: (option: ShippingOption) => void;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [selectedShipping, setSelectedShipping] = useState<ShippingOption>(SHIPPING_OPTIONS[0]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load cart state from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('alashraf_cart');
    const savedShipping = localStorage.getItem('alashraf_shipping_id');

    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart storage", e);
        localStorage.removeItem('alashraf_cart');
      }
    }

    if (savedShipping) {
      const option = SHIPPING_OPTIONS.find(o => o.id === savedShipping);
      if (option) setSelectedShipping(option);
    }

    setIsInitialized(true);
  }, []);

  // Save cart state to localStorage whenever it changes
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('alashraf_cart', JSON.stringify(items));
      localStorage.setItem('alashraf_shipping_id', selectedShipping.id);
    }
  }, [items, selectedShipping, isInitialized]);

  const addToCart = (product: Product) => {
    setItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setItems(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setItems([]);
    setSelectedShipping(SHIPPING_OPTIONS[0]);
  };

  const cartTotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      items, 
      addToCart, 
      removeFromCart, 
      clearCart, 
      selectedShipping, 
      setSelectedShipping, 
      cartTotal, 
      itemCount 
    }}>
      {children}
    </CartContext.Provider>
  );
};