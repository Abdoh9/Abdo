import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, ArrowRight, Truck, Plane, Crown, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { SHIPPING_OPTIONS } from '../constants';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { items, removeFromCart, cartTotal, selectedShipping, setSelectedShipping } = useCart();

  if (!isOpen) return null;

  const totalWithShipping = cartTotal + (items.length > 0 ? selectedShipping.price : 0);

  const getShippingIcon = (id: string) => {
    switch (id) {
      case 'express': return <Plane size={18} />;
      case 'royal': return <Crown size={18} />;
      default: return <Truck size={18} />;
    }
  };

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-[120] flex justify-end">
      {/* Backdrop with Blur */}
      <div 
        className="absolute inset-0 bg-slate-900/20 dark:bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
      />
      
      {/* Sidebar Container */}
      <div className="relative w-full max-w-md bg-white/95 dark:bg-royal-950/95 backdrop-blur-xl h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300 border-r-0 border-l border-slate-200 dark:border-slate-800">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
             <div className="bg-slate-900 dark:bg-gold-500 text-white dark:text-royal-950 p-2 rounded-xl">
               <ShoppingBag size={20} />
             </div>
             <h2 className="text-xl font-black text-slate-900 dark:text-white">سلة المشتريات</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-500 dark:text-slate-300">
            <X size={24} />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-400">
              <ShoppingBag size={48} className="mb-4 opacity-20" />
              <p className="font-bold">السلة فارغة حالياً</p>
              <button onClick={onClose} className="mt-4 text-gold-500 text-sm font-bold hover:underline">
                تصفح المنتجات
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-3 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-xl p-2 flex items-center justify-center shrink-0">
                       <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white truncate">{item.name}</h3>
                      <p className="text-gold-600 dark:text-gold-400 font-bold mt-1">{item.price.toLocaleString()} ج.م</p>
                      <p className="text-xs text-slate-400 mt-1">الكمية: {item.quantity}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-xl transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Shipping Section */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Truck size={14} />
                  خيارات الشحن
                </h4>
                <div className="space-y-3">
                  {SHIPPING_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSelectedShipping(option)}
                      className={`w-full text-right p-4 rounded-2xl border-2 transition-all flex items-center justify-between group ${
                        selectedShipping.id === option.id
                          ? 'border-slate-900 dark:border-gold-500 bg-slate-50 dark:bg-slate-800'
                          : 'border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg transition-colors ${selectedShipping.id === option.id ? 'bg-slate-900 dark:bg-gold-500 text-white dark:text-royal-950' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                          {getShippingIcon(option.id)}
                        </div>
                        <div>
                          <p className={`text-sm font-bold ${selectedShipping.id === option.id ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                            {option.name}
                          </p>
                          <p className="text-[10px] text-slate-400">{option.estimatedDays}</p>
                        </div>
                      </div>
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        {option.price === 0 ? 'مجاني' : `${option.price}`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Summary */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md">
          <div className="space-y-2 mb-6">
            <div className="flex justify-between items-center text-sm text-slate-500">
              <span>المجموع الفرعي</span>
              <span className="font-bold">{cartTotal.toLocaleString()} ج.م</span>
            </div>
            <div className="flex justify-between items-center text-sm text-slate-500">
              <span>الشحن</span>
              <span className="font-bold">{items.length > 0 ? selectedShipping.price : 0} ج.م</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-slate-200 dark:border-slate-700 mt-2">
              <span className="text-lg font-black text-slate-900 dark:text-white">الإجمالي</span>
              <span className="text-2xl font-black text-slate-900 dark:text-gold-500">
                {totalWithShipping.toLocaleString()} <span className="text-xs font-bold text-slate-400">ج.م</span>
              </span>
            </div>
          </div>
          <button 
            disabled={items.length === 0}
            onClick={handleCheckout}
            className="w-full bg-slate-900 dark:bg-gold-500 text-white dark:text-royal-950 font-black py-4 rounded-2xl flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl hover:scale-[1.02]"
          >
            <span>إتمام الشراء الآمن</span>
            <ArrowRight size={20} className="rtl:rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;