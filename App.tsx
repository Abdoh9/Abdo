import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { WishlistProvider } from './contexts/WishlistContext';
import { UIProvider } from './contexts/UIContext';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import CartSidebar from './components/CartSidebar';
import WishlistSidebar from './components/WishlistSidebar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Profile from './pages/Profile';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import AIAssistant from './components/AIAssistant';
import QuickViewModal from './components/QuickViewModal';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  return (
    <ThemeProvider>
      <UIProvider>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <Router>
                <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans text-right transition-colors duration-300" dir="rtl">
                  <Navbar 
                    toggleCart={() => setIsCartOpen(true)} 
                    toggleWishlist={() => setIsWishlistOpen(true)}
                  />
                  
                  <CartSidebar 
                    isOpen={isCartOpen} 
                    onClose={() => setIsCartOpen(false)} 
                  />

                  <WishlistSidebar 
                    isOpen={isWishlistOpen} 
                    onClose={() => setIsWishlistOpen(false)} 
                  />
                  
                  <main>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/shop" element={<Shop />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/profile" element={<Profile />} />
                      <Route path="/product/:id" element={<ProductDetails />} />
                      <Route path="/checkout" element={<Checkout />} />
                    </Routes>
                  </main>

                  {/* Footer */}
                  <footer className="bg-royal-900 dark:bg-black/50 text-white py-12 mt-auto border-t border-royal-800 dark:border-gray-800">
                    <div className="container mx-auto px-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                          <h3 className="text-2xl font-black mb-4">الأشراف</h3>
                          <p className="text-gray-400 text-sm">وجهتك الأولى للإلكترونيات الفاخرة والحلول الذكية.</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-gold-500 mb-4">روابط سريعة</h4>
                          <ul className="space-y-2 text-sm text-gray-300">
                            <li><a href="#" className="hover:text-white">الرئيسية</a></li>
                            <li><a href="#" className="hover:text-white">المتجر</a></li>
                            <li><a href="#" className="hover:text-white">من نحن</a></li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-bold text-gold-500 mb-4">تواصل معنا</h4>
                          <ul className="space-y-2 text-sm text-gray-300">
                            <li>الرياض، المملكة العربية السعودية</li>
                            <li>info@alashraf.tech</li>
                            <li>+966 50 000 0000</li>
                          </ul>
                        </div>
                         <div>
                          <h4 className="font-bold text-gold-500 mb-4">حقوق النشر</h4>
                           <p className="text-xs text-gray-400">© {new Date().getFullYear()} جميع الحقوق محفوظة لمتجر الأشراف.</p>
                        </div>
                      </div>
                    </div>
                  </footer>

                  <AIAssistant />
                  <QuickViewModal />
                </div>
              </Router>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </UIProvider>
    </ThemeProvider>
  );
}

export default App;