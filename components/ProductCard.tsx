import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { Plus, Star, Heart, Tag, Eye, ShoppingBag, Percent, ArrowUpRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useUI } from '../contexts/UIContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { setQuickViewProduct } = useUI();

  const isLiked = isInWishlist(product.id);

  const handleNavigate = () => {
    navigate(`/product/${product.id}`);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div 
      onClick={handleNavigate}
      className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 group overflow-hidden flex flex-col h-full relative cursor-pointer hover:shadow-[0_30px_60px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_30px_60px_rgba(0,0,0,0.2)] transition-all duration-700 hover:-translate-y-2"
    >
      
      {/* Wishlist Button - Top Left */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(product);
        }}
        className={`absolute top-5 left-5 z-20 p-3 rounded-2xl backdrop-blur-xl transition-all duration-300 ${
          isLiked 
            ? 'bg-red-500 text-white shadow-lg' 
            : 'bg-white/80 dark:bg-slate-800/80 text-slate-400 hover:text-red-500 shadow-sm'
        }`}
      >
        <Heart size={18} className={isLiked ? 'fill-white' : ''} />
      </button>

      {/* Image Container */}
      <div className="relative p-10 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-center h-80 overflow-hidden">
        {product.discountPercentage && (
          <div className="absolute top-5 right-5 bg-slate-900 text-white text-[10px] px-3 py-1.5 rounded-full font-black z-10 flex items-center gap-1 shadow-xl">
            <Percent size={10} />
            وفر {product.discountPercentage}%
          </div>
        )}

        {/* Action Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-10 bg-slate-900/10 backdrop-blur-[2px]">
          <div className="flex gap-3 scale-90 group-hover:scale-100 transition-transform duration-500">
            <button 
              onClick={handleQuickView}
              className="bg-white text-slate-900 px-5 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-2xl hover:bg-gold-500 transition-all active:scale-95"
            >
              <Eye size={18} />
              رؤية سريعة
            </button>
            <button 
              onClick={handleAddToCart}
              className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl hover:bg-gold-500 hover:text-royal-950 transition-all active:scale-95"
            >
              <ShoppingBag size={20} />
            </button>
          </div>
        </div>

        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-1000 drop-shadow-2xl" 
        />
      </div>
      
      {/* Info Section */}
      <div className="p-8 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{product.category}</span>
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-gold-400 text-gold-400" />
            <span className="text-xs font-bold text-slate-500">{product.rating}</span>
          </div>
        </div>
        
        <h3 className="text-xl font-black text-slate-900 dark:text-white mb-3 leading-tight group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">
          {product.name}
        </h3>
        
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-xs text-slate-300 line-through font-bold mb-1">{product.originalPrice.toLocaleString()} ج.م</span>
            )}
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                {product.price.toLocaleString()}
              </span>
              <span className="text-xs font-bold text-slate-400">ج.م</span>
            </div>
          </div>
          
          <div className="text-slate-200 dark:text-slate-800 group-hover:text-gold-500 transition-colors">
            <ArrowUpRight size={24} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;