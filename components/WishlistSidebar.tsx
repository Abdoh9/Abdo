import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext';

interface WishlistSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const WishlistSidebar: React.FC<WishlistSidebarProps> = ({ isOpen, onClose }) => {
  const { wishlistItems, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Sidebar */}
      <div className="relative w-full max-w-md bg-white dark:bg-gray-900 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300 transition-colors border-l dark:border-gray-800">
        <div className="p-6 border-b dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-gray-950">
          <div className="flex items-center gap-2">
            <Heart className="text-red-500 fill-red-500" size={24} />
            <h2 className="text-xl font-bold text-royal-900 dark:text-white">المفضلة</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition-colors text-gray-800 dark:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {wishlistItems.length === 0 ? (
            <div className="text-center text-gray-500 dark:text-gray-400 mt-20 flex flex-col items-center">
              <Heart size={48} className="mb-4 text-gray-300 dark:text-gray-700" />
              <p>قائمة الأمنيات فارغة</p>
            </div>
          ) : (
            wishlistItems.map((item) => (
              <div key={item.id} className="group relative bg-white dark:bg-gray-800 border dark:border-gray-700 p-4 rounded-xl shadow-sm hover:shadow-md transition-all">
                <div className="flex gap-4 items-center">
                  <div className="w-20 h-20 bg-gray-50 dark:bg-gray-700 rounded-lg p-2 flex items-center justify-center">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-sm text-gray-800 dark:text-gray-100 mb-1">{item.name}</h3>
                    <p className="text-gold-600 dark:text-gold-400 font-black text-sm">{item.price.toLocaleString()} ج.م</p>
                  </div>
                </div>
                
                <div className="mt-4 flex gap-2">
                  <button 
                    onClick={() => {
                      addToCart(item);
                      toggleWishlist(item); // Optional: Remove from wishlist after adding to cart
                    }}
                    className="flex-1 bg-royal-900 dark:bg-white text-white dark:text-royal-900 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    <ShoppingBag size={16} />
                    إضافة للسلة
                  </button>
                  <button 
                    onClick={() => toggleWishlist(item)}
                    className="p-2 border border-gray-200 dark:border-gray-600 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    title="حذف من المفضلة"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default WishlistSidebar;