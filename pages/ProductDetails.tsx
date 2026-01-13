import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PRODUCTS, SHIPPING_OPTIONS } from '../constants';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { 
  Star, 
  ShoppingBag, 
  Heart, 
  ArrowRight, 
  Truck, 
  ShieldCheck, 
  RefreshCcw, 
  Cpu, 
  HardDrive, 
  Layout, 
  Monitor,
  ChevronLeft,
  ChevronRight,
  Share2
} from 'lucide-react';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const product = PRODUCTS.find(p => p.id === Number(id));
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.scrollY;
        // Parallax effect: Move image slightly down as user scrolls down
        // This creates a sense of depth where the image feels 'further away' or detached
        const val = scrolled * 0.12; 
        requestAnimationFrame(() => {
          if (parallaxRef.current) {
            parallaxRef.current.style.transform = `translateY(${val}px)`;
          }
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-white dark:bg-royal-950">
        <h2 className="text-2xl font-black mb-4 text-slate-900 dark:text-white">المنتج غير موجود</h2>
        <button onClick={() => navigate('/shop')} className="text-gold-500 font-bold hover:underline">العودة للمتجر</button>
      </div>
    );
  }

  const isLiked = isInWishlist(product.id);
  const galleryImages = product.imageUrls && product.imageUrls.length > 0 ? product.imageUrls : [product.image];

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-royal-950 relative overflow-hidden pt-24 pb-12">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Navigation Header */}
        <div className="flex items-center justify-between mb-8 animate-in slide-in-from-top duration-500">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white font-bold transition-colors group"
          >
            <div className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition-colors">
               <ArrowRight size={20} className="rotate-0" />
            </div>
            <span>العودة</span>
          </button>
          
          <button className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
            <Share2 size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left: Product Gallery */}
          <div className="space-y-6 animate-in slide-in-from-right duration-700">
            <div className="relative aspect-square bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border border-slate-100 dark:border-slate-800 p-8 flex items-center justify-center group overflow-hidden">
              
              {/* Main Image with Parallax Wrapper */}
              <div ref={parallaxRef} className="w-full h-full flex items-center justify-center will-change-transform">
                <img 
                  src={galleryImages[activeImageIndex]} 
                  alt={product.name} 
                  className="w-full h-full object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Navigation Arrows */}
              {galleryImages.length > 1 && (
                <>
                  <button 
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-md text-slate-900 dark:text-white opacity-0 group-hover:opacity-100 transition-all hover:scale-110 shadow-lg z-20"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button 
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-md text-slate-900 dark:text-white opacity-0 group-hover:opacity-100 transition-all hover:scale-110 shadow-lg z-20"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}

              {product.isNew && (
                <div className="absolute top-6 right-6 bg-slate-900 dark:bg-gold-500 text-white dark:text-royal-950 text-xs font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-lg z-20">
                  جديد
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {galleryImages.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar justify-center">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx 
                        ? 'border-gold-500 ring-2 ring-gold-500/30' 
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <div className="absolute inset-0 bg-slate-50 dark:bg-slate-800" />
                    <img src={img} alt="Thumb" className="absolute inset-0 w-full h-full object-contain p-2" />
                  </button>
                ))}
              </div>
            )}
            
            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4">
               {[
                 { icon: <ShieldCheck size={20} />, text: 'ضمان عامين' },
                 { icon: <RefreshCcw size={20} />, text: 'استرجاع مجاني' },
                 { icon: <Star size={20} />, text: 'منتج أصلي 100%' }
               ].map((badge, i) => (
                 <div key={i} className="glass p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2 border border-slate-100 dark:border-slate-800">
                    <div className="text-gold-500">{badge.icon}</div>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">{badge.text}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col h-full animate-in slide-in-from-left duration-700 delay-100">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                 <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                   {product.category}
                 </span>
                 <div className="flex items-center gap-1 text-gold-500">
                   <Star size={14} className="fill-gold-500" />
                   <span className="text-sm font-bold text-slate-400">({product.rating})</span>
                 </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 leading-tight tracking-tight">
                {product.name}
              </h1>
              
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-5xl font-black text-slate-900 dark:text-gold-500 tracking-tighter">
                  {product.price.toLocaleString()}
                </span>
                <span className="text-xl font-bold text-slate-400">ج.م</span>
                {product.originalPrice && (
                  <span className="text-lg text-slate-300 line-through font-bold decoration-2">
                    {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed mb-8 border-l-4 border-gold-500 pl-4">
                {product.description}
              </p>

              {/* Specs Grid (Bento Style) */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { label: 'المعالج', value: product.specs.cpu, icon: <Cpu /> },
                  { label: 'الذاكرة', value: product.specs.ram, icon: <Layout /> },
                  { label: 'التخزين', value: product.specs.storage, icon: <HardDrive /> },
                  { label: 'الشاشة', value: product.specs.screen, icon: <Monitor /> }
                ].filter(s => s.value).map((spec, i) => (
                  <div key={i} className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-3 transition-colors hover:border-gold-500/30">
                    <div className="p-2 bg-white dark:bg-slate-800 rounded-lg text-slate-400 shadow-sm">
                      {React.cloneElement(spec.icon as any, { size: 18 })}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{spec.label}</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{spec.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Shipping Teaser */}
              <div className="glass p-4 rounded-2xl mb-8 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 p-2 rounded-xl">
                    <Truck size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">توصيل سريع متاح</p>
                    <p className="text-xs text-slate-500">احصل عليه خلال {SHIPPING_OPTIONS[0].estimatedDays}</p>
                  </div>
                </div>
                <button className="text-xs font-bold text-slate-900 dark:text-gold-500 hover:underline">
                  عرض الخيارات
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-auto">
                <button 
                  onClick={() => addToCart(product)}
                  className="flex-[3] bg-slate-900 dark:bg-gold-500 text-white dark:text-royal-950 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-slate-900/20 dark:hover:shadow-gold-500/20 transition-all active:scale-95"
                >
                  <ShoppingBag size={22} />
                  إضافة للسلة
                </button>
                <button 
                  onClick={() => toggleWishlist(product)}
                  className={`flex-1 rounded-2xl border-2 flex items-center justify-center transition-all ${
                    isLiked 
                      ? 'bg-red-50 border-red-500 text-red-500' 
                      : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:border-slate-900 dark:hover:border-white hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Heart size={24} className={isLiked ? 'fill-red-500' : ''} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;