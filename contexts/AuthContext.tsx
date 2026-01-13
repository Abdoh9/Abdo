
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Order } from '../types';

interface AuthContextType {
  user: User | null;
  login: (method: 'google' | 'phone' | 'email', data?: string, password?: string) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  addOrder: (order: Order) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('auth_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('auth_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('auth_user');
    }
  }, [user]);

  const login = async (method: 'google' | 'phone' | 'email', data?: string, password?: string) => {
    // Simulating API call with delay
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        // Mock validation for email/password
        if (method === 'email' && !data) {
          reject(new Error('البريد الإلكتروني مطلوب'));
          return;
        }

        const mockUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          name: method === 'google' ? 'أحمد الأشرف' : (data?.split('@')[0] || 'مستخدم الأشراف'),
          email: method === 'email' || method === 'google' ? data : undefined,
          phone: method === 'phone' ? data : undefined,
          avatar: '',
          joinedAt: new Date().toLocaleDateString('ar-EG'),
          orders: [],
          address: {
            city: '',
            street: '',
            zip: ''
          }
        };
        
        setUser(mockUser);
        resolve();
      }, 1500);
    });
  };

  const updateUser = (data: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...data } : null);
  };

  const addOrder = (order: Order) => {
    setUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        orders: [order, ...prev.orders]
      };
    });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, addOrder, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
