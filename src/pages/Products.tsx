import { useState, useMemo } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { MapPin, Sparkles, Filter, ArrowUpDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Products() {
  const { t } = useLanguage();
  const products = t('products.items') as any[];
  
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');

  const categories = [
    { id: 'all', label: t('products.filters.all') },
    { id: 'vanilla', label: t('products.filters.vanilla') },
    { id: 'spices', label: t('products.filters.spices') },
    { id: 'fruits', label: t('products.filters.fruits') },
    { id: 'preserves', label: t('products.filters.preserves') },
  ];

  const filteredAndSortedProducts = useMemo(() => {
    if (!Array.isArray(products)) return [];
    
    // Filter
    let result = products.filter(p => 
      activeCategory === 'all' ? true : p.category === activeCategory
    );

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'popularity') {
        return b.popularity - a.popularity;
      } else if (sortBy === 'nameAsc') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'nameDesc') {
        return b.name.localeCompare(a.name);
      }
      return 0;
    });

    return result;
  }, [products, activeCategory, sortBy]);

  return (
    <div className="bg-stone-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-stone-900 py-24 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
          {t('products.title')}
        </h1>
        <p className="text-xl text-stone-300 max-w-2xl mx-auto">
          {t('products.subtitle')}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        {/* Controls Section */}
        <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 mb-12 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <div className="flex items-center gap-2 mr-2 text-stone-400">
              <Filter className="h-4 w-4" />
            </div>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat.id 
                    ? 'bg-emerald-600 text-white shadow-sm' 
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 text-stone-400">
              <ArrowUpDown className="h-4 w-4" />
              <span className="text-sm font-medium text-stone-600 whitespace-nowrap">{t('products.sort.label')}</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full md:w-auto bg-stone-50 border border-stone-200 text-stone-700 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block p-2.5 outline-none transition-shadow cursor-pointer"
            >
              <option value="popularity">{t('products.sort.popularity')}</option>
              <option value="nameAsc">{t('products.sort.nameAsc')}</option>
              <option value="nameDesc">{t('products.sort.nameDesc')}</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredAndSortedProducts.map((product: any, index: number) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col h-full border border-stone-100"
              >
                <div className="aspect-[4/3] relative overflow-hidden bg-stone-100">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-emerald-700 uppercase tracking-wider shadow-sm">
                    {t(`products.filters.${product.category}`)}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-stone-900 mb-2">{product.name}</h3>
                  <p className="text-stone-600 text-sm mb-6 flex-grow">{product.desc}</p>
                  
                  <div className="space-y-3 mt-auto pt-4 border-t border-stone-100">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-0.5 leading-none">
                          {t('products.origin')}
                        </span>
                        <span className="text-xs text-stone-700 font-medium">{product.origin}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Sparkles className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-0.5 leading-none">
                          {t('products.benefits')}
                        </span>
                        <span className="text-xs text-stone-700 font-medium">{product.benefits}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredAndSortedProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-stone-500 text-lg">Aucun produit ne correspond à cette catégorie.</p>
          </div>
        )}
      </div>
    </div>
  );
}
