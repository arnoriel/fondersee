import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop, type Product } from '../context/ShopContext';
import { Search as SearchIcon, ArrowLeft, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Search: React.FC = () => {
  const { products } = useShop();
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [suggestions, setSuggestions] = useState<Product[]>([]);

  useEffect(() => {
    if (keyword.length > 0) {
      const matches = products.filter(p => p.name.toLowerCase().includes(keyword.toLowerCase()));
      setSuggestions(matches);
    } else {
      setSuggestions([]);
    }
  }, [keyword, products]);

  const handleSearch = () => {
    if (keyword) setShowResults(true);
  };

  const handleProductClick = (id: string) => {
    navigate(`/product/${id}`);
  };

  const clearSearch = () => {
    setKeyword('');
    setSuggestions([]);
  };

  return (
    <div className="pt-24 md:pt-32 px-4 md:px-6 max-w-7xl mx-auto min-h-screen overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!showResults ? (
          // --- PHASE 1: Search Input & Suggestions ---
          <motion.div 
            key="search-input"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="max-w-2xl mx-auto mt-10 md:mt-20"
          >
            <h1 className="font-serif text-3xl md:text-4xl mb-8 md:mb-12 text-center leading-tight">
              What are you <br className="md:hidden" /> looking for?
            </h1>
            
            <div className="relative">
              <div className="flex items-center border-b-2 border-black pb-3">
                <SearchIcon className="text-gray-400 mr-3 md:mr-4" size={20} />
                <input 
                  type="text" 
                  placeholder="Type 'Coat', 'Silk'..." 
                  className="w-full text-lg md:text-2xl outline-none bg-transparent placeholder:text-gray-300 transition-all"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  autoFocus
                />
                {keyword && (
                  <button onClick={clearSearch} className="p-1 text-gray-400 hover:text-black">
                    <X size={18} />
                  </button>
                )}
              </div>
              
              {/* Dropdown Suggestions - Optimized for Thumb Tap */}
              {suggestions.length > 0 && (
                <div className="absolute top-full left-0 w-full bg-white shadow-2xl mt-1 z-20 border border-gray-50 max-h-[60vh] overflow-y-auto">
                  {suggestions.map(p => (
                    <div 
                      key={p.id} 
                      onClick={() => handleProductClick(p.id)}
                      className="p-4 md:p-5 hover:bg-gray-50 cursor-pointer flex items-center gap-4 border-b border-gray-50 last:border-none active:bg-gray-100 transition"
                    >
                      <div className="w-12 h-12 flex-shrink-0 bg-gray-100 overflow-hidden rounded-sm">
                        <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="overflow-hidden">
                        <p className="font-medium text-sm md:text-base truncate">{p.name}</p>
                        <p className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest font-bold">Rp {p.price.toLocaleString('id-ID')}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              <button 
                onClick={handleSearch}
                className="mt-8 md:mt-12 w-full bg-black text-white py-4 md:py-5 uppercase text-[10px] md:text-xs font-bold tracking-[0.3em] hover:bg-gray-800 active:scale-[0.98] transition-all"
              >
                Show Results
              </button>
            </div>
          </motion.div>
        ) : (
          // --- PHASE 2: Results Grid ---
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pb-20"
          >
             <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4 border-b border-gray-100 pb-6">
               <div className="flex items-center gap-3">
                 <button 
                    onClick={() => setShowResults(false)} 
                    className="flex items-center gap-2 text-[10px] md:text-xs uppercase tracking-widest font-bold text-gray-400 hover:text-black transition-colors"
                  >
                   <ArrowLeft size={16} /> Back
                 </button>
                 <span className="w-[1px] h-4 bg-gray-200" />
                 <h2 className="text-xl md:text-2xl font-serif">Results for "{keyword}"</h2>
               </div>
               <p className="text-[10px] md:text-xs uppercase tracking-widest text-gray-400">{suggestions.length} items found</p>
             </div>
             
             {/* 2 Columns on Mobile, 4 on Desktop */}
             <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">
                {suggestions.length > 0 ? suggestions.map(product => (
                   <div key={product.id} className="group cursor-pointer" onClick={() => handleProductClick(product.id)}>
                     <div className="aspect-[3/4] md:h-80 bg-[#f9f9f9] mb-4 overflow-hidden relative">
                        <img 
                          src={product.images[0]} 
                          alt={product.name}
                          className="w-full h-full object-cover md:group-hover:scale-105 transition duration-700 ease-out"
                        />
                     </div>
                     <div className="space-y-1">
                        <p className="text-[9px] md:text-[10px] text-gray-400 uppercase tracking-widest font-bold">{product.brand}</p>
                        <h3 className="font-serif text-sm md:text-lg leading-tight truncate">{product.name}</h3>
                        <p className="text-sm font-medium">Rp {product.price.toLocaleString('id-ID')}</p>
                     </div>
                   </div>
                )) : (
                  <div className="col-span-2 lg:col-span-4 text-center py-20 bg-gray-50 flex flex-col items-center">
                    <p className="text-gray-400 italic mb-4">No products found matching your style.</p>
                    <button onClick={() => setShowResults(false)} className="text-xs uppercase tracking-widest font-bold underline">Try another keyword</button>
                  </div>
                )}
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Search;