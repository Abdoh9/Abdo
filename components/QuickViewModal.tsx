import React from 'react';
import { X, Star, ShoppingBag, ArrowRight } from 'lucide-react';
import { useUI } from '../contexts/UIContext';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';

const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct } = useUI();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  if (!quickViewProduct) return null;

  const handleClose = () => setQuickViewProduct(null);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(quickViewProduct);
    handleClose();
  };

  const handleViewDetails = () => {
    navigate(`/product/${quickViewProduct.id}`);
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-royal-900/60 backdrop-blur-md animate-in fade-in duration-300" 
        onClick={handleClose} 
      />
      
      <div className="relative w-full max-w-4xl bg-white dark:bg-gray-900 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-300">
        <button 
          onClick={handleClose} 
          className="absolute top-6 left-6 z-10 bg-white/80 dark:bg-gray-800/80 p-2 rounded-full text-gray-500 hover:text-royal-900 dark:hover:text-white transition-colors shadow-sm"
        >
          <X size={24} />
        </button>

        {/* Product Image Section */}
        <div className="flex-1 bg-gray-50 dark:bg-gray-800/50 p-8 flex items-center justify-center min-h-[300px] md:min-h-0">
          <img 
            src={quickViewProduct.image} 
            alt={quickViewProduct.name} 
            className="w-full h-full max-h-[400px] object-contain drop-shadow-2xl animate-float"
          />
        </div>

        {/* Product Details Section */}
        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1 text-gold-500">
              <Star size={16} className="fill-gold-500" />
              <span className="text-sm font-bold text-gray-400">{quickViewProduct.rating}</span>
            </div>
            <span className="text-xs font-bold text-gray-300 uppercase tracking-widest px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-md">
              {quickViewProduct.category}
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-black text-royal-900 dark:text-white mb-4 leading-tight">
            {quickViewProduct.name}
          </h2>
          
          <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed line-clamp-4">
            {quickViewProduct.description}
          </p>

          <div className="mb-10 flex items-baseline gap-3">
             <span className="text-4xl font-black text-red-600 dark:text-gold-500">
               {quickViewProduct.price.toLocaleString()}
             </span>
             <span className="text-sm font-bold text-gray-400 uppercase">ج.م</span>
             {quickViewProduct.originalPrice && (
               <span className="text-lg text-gray-300 line-through font-bold">
                 {quickViewProduct.originalPrice.toLocaleString()}
               </span>
             )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleAddToCart}
              className="flex-[2] bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900 py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:shadow-xl transition-all active:scale-95"
            >
              <ShoppingBag size={24} />
              إضافة للسلة
            </button>
            <button 
              onClick={handleViewDetails}
              className="flex-1 bg-gray-100 dark:bg-gray-800 text-royal-900 dark:text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
            >
              <span>التفاصيل</span>
              <ArrowRight size={18} className="rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;