import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { Category } from '../types';
import ProductCard from '../components/ProductCard';
import { Filter, Search as SearchIcon, X, Sparkles, SlidersHorizontal } from 'lucide-react';
import { useUI } from '../contexts/UIContext';

const Shop: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { searchQuery, setSearchQuery } = useUI();
  
  const categories = ['All', ...Object.values(Category)];
  const suggestions = ["M3 Max", "OLED", "16GB RAM", "Gaming", "4K", "ThinkPad"];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return PRODUCTS.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      if (!query) return matchesCategory;
      
      const searchableValues = [
        p.name.toLowerCase(),
        p.description.toLowerCase(),
        p.category.toLowerCase(),
        ...Object.values(p.specs).map(val => val?.toLowerCase() || '')
      ];

      return matchesCategory && searchableValues.some(val => val.includes(query));
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white dark:bg-royal-950 pt-20">
      
      {/* 1. Shop Header & Search */}
      <div className="relative bg-slate-50 dark:bg-royal-900/20 py-16 mb-12 border-b border-slate-100 dark:border-slate-800">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-in slide-in-from-bottom duration-700">
             <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
               المتجر الرقمي
             </h1>
             <p className="text-lg text-slate-500 dark:text-slate-400">
               تصفح أحدث التقنيات المختارة بعناية لتناسب طموحك.
             </p>

             {/* Search Bar */}
             <div className="relative max-w-2xl mx-auto group">
               <div className="absolute inset-0 bg-gold-500/20 blur-xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
               <div className="relative glass rounded-full flex items-center p-2 shadow-lg border border-slate-200 dark:border-slate-700 transition-colors focus-within:border-gold-500">
                  <div className="pl-4 pr-3 text-slate-400">
                    <SearchIcon size={24} />
                  </div>
                  <input 
                    type="text"
                    placeholder="ابحث عن المنتج، المواصفات، أو الموديل..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent border-none outline-none text-slate-900 dark:text-white placeholder-slate-400 py-3 text-lg"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full text-slate-400 transition-colors">
                      <X size={20} />
                    </button>
                  )}
               </div>
               
               {/* Quick Suggestions */}
               <div className="flex flex-wrap justify-center gap-2 mt-4 opacity-70 hover:opacity-100 transition-opacity">
                 {suggestions.map(s => (
                   <button
                     key={s}
                     onClick={() => setSearchQuery(s)}
                     className="text-xs px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-gold-500 hover:text-gold-500 transition-colors"
                   >
                     {s}
                   </button>
                 ))}
               </div>
             </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 pb-24">
        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 sticky top-24 z-30 glass p-4 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm backdrop-blur-xl">
           <div className="flex items-center gap-3 overflow-x-auto w-full md:w-auto no-scrollbar pb-1 md:pb-0">
              <div className="flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-slate-700 text-slate-500">
                <SlidersHorizontal size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">فلتر:</span>
              </div>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat 
                      ? 'bg-slate-900 dark:bg-gold-500 text-white dark:text-royal-950 shadow-md' 
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {cat === 'All' ? 'الكل' : cat}
                </button>
              ))}
           </div>
           
           <div className="text-sm font-bold text-slate-400 whitespace-nowrap">
              {filteredProducts.length} منتج
           </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 min-h-[400px] content-start">
          {filteredProducts.map((product, index) => (
            <div 
              key={`${product.id}-${selectedCategory}-${searchQuery}`} 
              className="animate-reveal" 
              style={{ 
                animationDelay: `${index * 50}ms`,
                animationFillMode: 'both' 
              }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        
        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
            <div className="bg-slate-50 dark:bg-slate-900 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <SearchIcon size={40} className="text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">لا توجد نتائج</h3>
            <p className="text-slate-500">حاول تغيير كلمات البحث أو تصفح فئات أخرى.</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-6 text-gold-500 font-bold hover:underline"
            >
              إعادة تعيين البحث
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;