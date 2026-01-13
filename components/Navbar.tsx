import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, Monitor, Search, Sun, Moon, Heart, User, LogOut, Settings } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useTheme } from '../contexts/ThemeContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useAuth } from '../contexts/AuthContext';
import { useUI } from '../contexts/UIContext';
import AuthModal from './AuthModal';

interface NavbarProps {
  toggleCart: () => void;
  toggleWishlist?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ toggleCart, toggleWishlist }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { theme, toggleTheme } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();
  const { searchQuery, setSearchQuery } = useUI();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const isActive = (path: string) => location.pathname === path ? "text-slate-900 dark:text-white font-black" : "text-slate-500 hover:text-slate-900 dark:hover:text-white";

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (location.pathname !== '/shop') {
      navigate('/shop');
    }
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (!isSearchOpen && searchQuery && location.pathname !== '/shop') {
      navigate('/shop');
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled ? 'py-4' : 'py-6'}`}>
        <div className="container mx-auto px-6">
          <div className={`glass border rounded-[2rem] px-6 md:px-10 py-3 flex justify-between items-center transition-all duration-500 ${isScrolled ? 'border-slate-200/50 dark:border-slate-700/30 shadow-2xl' : 'border-transparent'}`}>
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group shrink-0">
              <div className="bg-slate-900 dark:bg-gold-500 p-2.5 rounded-2xl text-white dark:text-royal-950 group-hover:rotate-12 transition-transform shadow-lg">
                <Monitor size={22} />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-black tracking-tighter leading-tight text-slate-900 dark:text-white uppercase">الأشراف</h1>
              </div>
            </Link>

            {/* Links - Hidden when search is fully expanded on medium screens if needed, but flex handles it */}
            <div className={`hidden lg:flex items-center gap-10 shrink-0 font-bold text-sm transition-opacity duration-300 ${isSearchOpen ? 'opacity-0 w-0 pointer-events-none' : 'opacity-100'}`}>
              <Link to="/" className={isActive('/')}>الرئيسية</Link>
              <Link to="/shop" className={isActive('/shop')}>المتجر</Link>
              <Link to="/about" className={isActive('/about')}>عن المتجر</Link>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 md:gap-4 shrink-0">
              
              {/* Expandable Search Bar */}
              <div className={`flex items-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isSearchOpen ? 'bg-slate-100 dark:bg-slate-800 pl-4 pr-1 rounded-2xl w-full md:w-80 shadow-inner' : 'w-10 bg-transparent'}`}>
                 <button 
                  onClick={toggleSearch}
                  className={`p-2.5 rounded-xl transition-all ${isSearchOpen ? 'text-slate-900 dark:text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-gold-500'}`}
                >
                  <Search size={20} />
                </button>
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="ابحث عن منتج..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onBlur={() => !searchQuery && setIsSearchOpen(false)}
                  className={`bg-transparent border-none outline-none text-sm font-bold text-slate-900 dark:text-white placeholder-slate-400 h-full transition-all duration-500 ${isSearchOpen ? 'w-full opacity-100 ml-2' : 'w-0 opacity-0 p-0'}`}
                />
                {isSearchOpen && searchQuery && (
                   <button onClick={() => setSearchQuery('')} className="p-1 text-slate-400 hover:text-red-500 transition-colors">
                     <X size={16} />
                   </button>
                )}
              </div>

              <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden md:block" />

              <button onClick={toggleTheme} className="p-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all text-slate-400 hover:text-gold-500 hidden sm:block">
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              <div className="flex items-center gap-2">
                <button onClick={toggleWishlist} className="relative p-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all group">
                  <Heart size={20} className="text-slate-400 group-hover:text-red-500" />
                  {wishlistCount > 0 && <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full shadow-lg" />}
                </button>
                
                <button onClick={toggleCart} className="relative p-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-900 dark:hover:bg-gold-500 text-slate-500 hover:text-white dark:hover:text-royal-950 rounded-2xl transition-all">
                  <ShoppingBag size={20} />
                  {itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gold-500 dark:bg-white text-royal-950 dark:text-royal-950 text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full shadow-lg">
                      {itemCount}
                    </span>
                  )}
                </button>
              </div>

              <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2 hidden md:block" />

              {isAuthenticated ? (
                <div className="relative hidden md:block">
                  <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center gap-2 p-1 pr-3 bg-slate-100 dark:bg-slate-800 rounded-2xl hover:shadow-md transition-all">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 hidden lg:block">{user?.name}</span>
                    <div className="w-8 h-8 rounded-xl border border-white dark:border-slate-700 bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                      <User size={18} className="text-slate-500 dark:text-slate-300" />
                    </div>
                  </button>
                  
                  {isProfileOpen && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                      <div className="p-2">
                        <Link 
                          to="/profile" 
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-2 w-full p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold transition-colors text-sm"
                        >
                          <User size={16} />
                          الملف الشخصي
                        </Link>
                        <button 
                          onClick={() => { logout(); setIsProfileOpen(false); }}
                          className="flex items-center gap-2 w-full p-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 font-bold transition-colors text-sm"
                        >
                          <LogOut size={16} />
                          خروج
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button onClick={() => setIsAuthModalOpen(true)} className="hidden md:block bg-slate-900 dark:bg-gold-500 text-white dark:text-royal-950 px-6 py-2.5 rounded-2xl font-black text-sm hover:shadow-xl transition-all active:scale-95">
                  دخول
                </button>
              )}

              <button className="lg:hidden p-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all text-slate-900 dark:text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden container mx-auto px-6 mt-4">
            <div className="glass rounded-[2rem] p-6 space-y-4 border border-slate-200/50 dark:border-slate-700/30 animate-in slide-in-from-top duration-300">
              {/* Mobile Search */}
              <div className="relative mb-4">
                 <input 
                   type="text" 
                   placeholder="بحث..." 
                   value={searchQuery}
                   onChange={handleSearchChange}
                   className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl py-3 px-10 text-sm font-bold outline-none focus:ring-2 focus:ring-gold-500 transition-all"
                 />
                 <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              </div>

              {isAuthenticated && (
                <div className="border-b dark:border-slate-800 pb-4 mb-2">
                  <div className="flex items-center gap-3 px-2 mb-4">
                     <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                       <User size={20} className="text-slate-500 dark:text-slate-300" />
                     </div>
                     <div>
                       <p className="font-bold text-slate-900 dark:text-white">{user?.name}</p>
                       <p className="text-xs text-slate-500">{user?.email || user?.phone}</p>
                     </div>
                  </div>
                  <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="block py-3 px-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-bold flex items-center gap-2 text-slate-700 dark:text-slate-200">
                    <Settings size={18} /> الملف الشخصي
                  </Link>
                  <button onClick={() => { logout(); setIsMenuOpen(false); }} className="w-full text-right py-3 px-2 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl text-red-500 font-bold flex items-center gap-2">
                    <LogOut size={18} /> تسجيل الخروج
                  </button>
                </div>
              )}

              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block py-4 px-6 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl font-black">الرئيسية</Link>
              <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="block py-4 px-6 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl font-black">المتجر</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block py-4 px-6 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl font-black">عن الأشراف</Link>
              
              {!isAuthenticated && (
                <button onClick={() => { setIsAuthModalOpen(true); setIsMenuOpen(false); }} className="w-full py-4 bg-slate-900 dark:bg-gold-500 text-white dark:text-royal-950 rounded-2xl font-black mt-2">
                  تسجيل الدخول
                </button>
              )}

              <div className="flex gap-4 pt-4 border-t dark:border-slate-800">
                <button onClick={() => {toggleCart(); setIsMenuOpen(false);}} className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 rounded-2xl font-bold flex items-center justify-center gap-2">
                   <ShoppingBag size={18} /> السلة ({itemCount})
                </button>
                <button onClick={() => {toggleWishlist?.(); setIsMenuOpen(false);}} className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 rounded-2xl font-bold flex items-center justify-center gap-2">
                   <Heart size={18} /> المفضلة
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </>
  );
};

export default Navbar;