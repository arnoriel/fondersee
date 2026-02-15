import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop, type Product } from '../context/ShopContext';
import { Search as SearchIcon } from 'lucide-react';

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

  return (
    <div className="pt-32 px-6 max-w-7xl mx-auto min-h-screen">
      {!showResults ? (
        // --- PHASE 1: Blank Input & Dropdown ---
        <div className="max-w-2xl mx-auto mt-20">
          <h1 className="font-serif text-4xl mb-8 text-center">What are you looking for?</h1>
          <div className="relative">
            <div className="flex items-center border-b-2 border-black pb-2">
              <SearchIcon className="text-gray-400 mr-4" />
              <input 
                type="text" 
                placeholder="Type 'Coat', 'Silk', etc..." 
                className="w-full text-2xl outline-none bg-transparent placeholder:text-gray-300"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                autoFocus
              />
            </div>
            
            {/* Dropdown Suggestions */}
            {suggestions.length > 0 && (
              <div className="absolute top-full left-0 w-full bg-white shadow-xl mt-2 z-10 border border-gray-100 max-h-60 overflow-y-auto">
                {suggestions.map(p => (
                  <div 
                    key={p.id} 
                    onClick={() => handleProductClick(p.id)}
                    className="p-4 hover:bg-gray-50 cursor-pointer flex items-center gap-4 transition"
                  >
                    <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover rounded" />
                    <div>
                      <p className="font-medium">{p.name}</p>
                      <p className="text-xs text-gray-500">Rp {p.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            <button 
              onClick={handleSearch}
              className="mt-8 w-full bg-black text-white py-4 uppercase tracking-widest hover:bg-gray-800 transition"
            >
              Search
            </button>
          </div>
        </div>
      ) : (
        // --- PHASE 2: Show All Products Grid ---
        <div>
           <div className="flex items-center gap-4 mb-8">
             <button onClick={() => setShowResults(false)} className="text-gray-400 hover:text-black">Back</button>
             <h2 className="text-2xl font-serif">Results for "{keyword}"</h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {suggestions.length > 0 ? suggestions.map(product => (
                 <div key={product.id} className="group cursor-pointer" onClick={() => handleProductClick(product.id)}>
                   <div className="h-64 bg-gray-100 mb-3 overflow-hidden">
                      <img src={product.images[0]} className="w-full h-full object-cover group-hover:scale-105 transition duration-500"/>
                   </div>
                   <h3 className="font-medium">{product.name}</h3>
                   <p className="text-gray-500 text-sm">Rp {product.price.toLocaleString()}</p>
                 </div>
              )) : (
                <p className="col-span-4 text-center text-gray-400 py-10">No products found matching your style.</p>
              )}
           </div>
        </div>
      )}
    </div>
  );
};

export default Search;