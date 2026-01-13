import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Monitor, Smartphone, Headphones, ArrowUpRight, ChevronLeft, ChevronRight, Percent } from 'lucide-react';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59, hours: prev.hours };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Sort by highest discount
  const featuredDeals = [...PRODUCTS]
    .sort((a, b) => (b.discountPercentage || 0) - (a.discountPercentage || 0))
    .slice(0, 8);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      // In RTL, scrolling left (negative) reveals items to the left (Next)
      // Scrolling right (positive) reveals items to the right (Prev)
      const scrollAmount = carouselRef.current.clientWidth / (window.innerWidth > 1024 ? 3 : 1);
      const sign = direction === 'left' ? -1 : 1;
      carouselRef.current.scrollBy({ left: sign * scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white dark:bg-royal-950">
      
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-[92vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold-500/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2" />

        <div className="container mx-auto px-6 relative z-10 flex justify-center">
          <div className="animate-reveal text-center">
            <h1 className="text-[25vw] font-black leading-none tracking-tighter text-slate-900 dark:text-white select-none mix-blend-overlay dark:mix-blend-normal opacity-90 hover:opacity-100 transition-opacity duration-500">
              الأشراف
            </h1>
          </div>
        </div>
      </section>

      {/* 2. Premium Category Spotlight */}
      <section className="py-24 bg-slate-50 dark:bg-royal-900/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'أجهزة اللابتوب', icon: <Monitor />, count: '120+ منتج', bg: 'bg-white' },
              { title: 'الهواتف الذكية', icon: <Smartphone />, count: '85+ منتج', bg: 'bg-white' },
              { title: 'الإكسسوارات', icon: <Headphones />, count: '300+ منتج', bg: 'bg-white' }
            ].map((cat, i) => (
              <Link to="/shop" key={i} className={`${cat.bg} dark:bg-royal-900 p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all group flex flex-col items-center text-center`}>
                <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-gold-500 group-hover:text-royal-950 transition-colors duration-500">
                  {React.cloneElement(cat.icon as any, { size: 32 })}
                </div>
                <h3 className="text-2xl font-black mb-2 text-slate-900 dark:text-white">{cat.title}</h3>
                <p className="text-slate-400 font-bold mb-6">{cat.count}</p>
                <div className="mt-auto flex items-center gap-2 text-slate-900 dark:text-gold-500 font-black text-sm opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                  عرض الكل <ArrowUpRight size={16} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Deals Carousel */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative">
          <div className="flex items-end justify-between mb-12">
            <div className="animate-in slide-in-from-right duration-700">
              <div className="flex items-center gap-2 mb-3 text-red-500 animate-pulse-soft">
                <span className="p-1.5 bg-red-100 dark:bg-red-900/30 rounded-lg">
                  <Percent size={18} />
                </span>
                <span className="font-bold uppercase tracking-widest text-xs md:text-sm">صفقات نارية</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-2">عروض مميزة</h2>
              <p className="text-slate-500 dark:text-slate-400">أعلى الخصومات الحصرية لهذا الموسم.</p>
            </div>
            
            <div className="flex gap-3">
              <button 
                onClick={() => scrollCarousel('right')}
                className="p-4 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white transition-all active:scale-95"
                aria-label="Previous"
              >
                <ChevronRight size={24} />
              </button>
              <button 
                onClick={() => scrollCarousel('left')}
                className="p-4 rounded-full bg-slate-900 dark:bg-gold-500 text-white dark:text-royal-950 hover:opacity-90 transition-all active:scale-95 shadow-xl hover:shadow-2xl"
                aria-label="Next"
              >
                <ChevronLeft size={24} />
              </button>
            </div>
          </div>

          <div 
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-12 -mx-4 px-4 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {featuredDeals.map((product) => (
              <div key={product.id} className="min-w-[85%] sm:min-w-[45%] lg:min-w-[30%] xl:min-w-[23%] snap-start transition-opacity duration-500">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Trust Indicators */}
      <section className="py-24 border-t dark:border-slate-800 mt-12">
        <div className="container mx-auto px-6">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
              <div className="text-center font-black text-3xl">APPLE</div>
              <div className="text-center font-black text-3xl">SONY</div>
              <div className="text-center font-black text-3xl">SAMSUNG</div>
              <div className="text-center font-black text-3xl">DELL</div>
           </div>
        </div>
      </section>

    </div>
  );
};

export default Home;