import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '../types';

interface UIContextType {
  isAIOpen: boolean;
  setIsAIOpen: (isOpen: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export const useUI = () => {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
};

export const UIProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <UIContext.Provider value={{ 
      isAIOpen, 
      setIsAIOpen, 
      searchQuery, 
      setSearchQuery,
      quickViewProduct,
      setQuickViewProduct
    }}>
      {children}
    </UIContext.Provider>
  );
};