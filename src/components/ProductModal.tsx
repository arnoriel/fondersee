import React, { useState, useEffect } from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { type Product, type Variant, useShop } from '../context/ShopContext';

interface ModalProps {
  product: Product | null;
  onClose: () => void;
}

const ProductModal: React.FC<ModalProps> = ({ product, onClose }) => {
  const { addToCart } = useShop();
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);

  // Reset variant pilihan saat produk di modal berganti
  useEffect(() => {
    if (product && product.variants.length > 0) {
      setSelectedVariant(product.variants[0]);
    }
  }, [product]);

  if (!product) return null;

  const handleAddToCart = () => {
    if (product && selectedVariant) {
      addToCart(product, selectedVariant, 1);
      onClose(); // Tutup modal setelah berhasil menambah ke cart
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]" 
        onClick={onClose}
      ></div>
      
      {/* Modal Content */}
      <div className="bg-white relative z-10 w-full h-full md:h-auto md:max-w-4xl grid grid-cols-1 md:grid-cols-2 shadow-2xl overflow-y-auto md:overflow-hidden animate-[slideUp_0.4s_ease-out] md:rounded-sm">
        
        {/* Close Button - Fixed di mobile agar selalu terlihat saat scroll */}
        <button 
          className="fixed md:absolute top-4 right-4 z-30 bg-white/90 md:bg-white/80 p-2 rounded-full hover:bg-black hover:text-white transition-colors shadow-md md:shadow-none" 
          onClick={onClose}
        >
          <X size={20} />
        </button>

        {/* Product Image Section */}
        <div className="h-[50vh] md:h-[600px] bg-gray-100 overflow-hidden sticky top-0 md:relative">
          <img 
            src={selectedVariant?.image || product.images[0]} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-500 md:hover:scale-105" 
          />
        </div>

        {/* Product Details Section */}
        <div className="p-6 md:p-12 flex flex-col justify-between bg-white min-h-[50vh] md:min-h-0">
          <div>
            <p className="text-gray-400 text-[10px] md:text-xs tracking-[0.2em] uppercase mb-2 font-semibold">
              {product.brand}
            </p>
            <h2 className="font-serif text-2xl md:text-4xl mb-2 md:mb-4 leading-tight">
              {product.name}
            </h2>
            <p className="text-xl md:text-2xl font-light mb-4 md:mb-6 text-gray-900">
              Rp {product.price.toLocaleString('id-ID')}
            </p>
            
            {/* Description - Lebih ringkas di mobile */}
            <p className="text-gray-600 mb-6 md:mb-8 leading-relaxed text-sm md:text-base border-l-2 border-black pl-4">
              {product.description}
            </p>
            
            {/* Variant Selection */}
            <div className="space-y-3 md:space-y-4 mb-8 md:mb-10">
              <h3 className="font-bold text-[10px] md:text-xs uppercase tracking-widest text-gray-500">
                Select Color: <span className="text-black">{selectedVariant?.name}</span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((v, i) => (
                  <button 
                    key={i} 
                    onClick={() => setSelectedVariant(v)}
                    className={`group relative p-1 rounded-full border-2 transition-all duration-300 ${
                      selectedVariant?.name === v.name ? 'border-black' : 'border-transparent hover:border-gray-200'
                    }`}
                  >
                    <div 
                      className="w-7 h-7 md:w-8 md:h-8 rounded-full border border-gray-100 shadow-inner" 
                      style={{ backgroundColor: v.colorCode }}
                    ></div>
                    {/* Tooltip - Hanya muncul di desktop/hover */}
                    <span className="hidden md:block absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                      {v.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Button - Sticky atau lebar penuh di bawah */}
          <div className="mt-auto pt-4">
            <button 
              onClick={handleAddToCart}
              className="w-full bg-black text-white py-4 md:py-5 flex items-center justify-center gap-3 group hover:bg-gray-900 transition-all duration-300 uppercase tracking-[0.2em] text-xs md:text-sm font-bold"
            >
              <ShoppingBag size={18} className="group-hover:-translate-y-1 transition-transform" />
              Add to Shopping Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;