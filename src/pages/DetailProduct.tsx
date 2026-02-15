import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useShop,type Variant } from '../context/ShopContext';

const DetailProduct: React.FC = () => {
  const { id } = useParams();
  const { products, addToCart } = useShop();
  const navigate = useNavigate();
  
  const product = products.find(p => p.id === id);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);

  if (!product) return <div>Product not found</div>;

  // Set default variant if not selected
  if (!selectedVariant && product.variants.length > 0) setSelectedVariant(product.variants[0]);

  const handleBuyNow = () => {
    if (selectedVariant) {
        // Direct checkout flow logic: Put in cart then go to checkout, OR pass state directly.
        // For simplicity: Add to cart -> Navigate to Cart (User can then checkout there)
        addToCart(product, selectedVariant, 1);
        navigate('/cart'); 
    }
  };

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="space-y-4">
        <div className="h-[600px] bg-gray-50">
           <img src={selectedVariant?.image || product.images[0]} className="w-full h-full object-cover" alt={product.name} />
        </div>
      </div>
      <div className="flex flex-col justify-center">
         <span className="text-gray-500 uppercase tracking-widest text-sm mb-2">{product.brand}</span>
         <h1 className="font-serif text-5xl mb-6">{product.name}</h1>
         <p className="text-2xl mb-8">Rp {product.price.toLocaleString('id-ID')}</p>
         
         <div className="mb-8">
            <p className="text-sm font-bold uppercase mb-4">Select Variant</p>
            <div className="flex flex-wrap gap-4">
               {product.variants.map((v, i) => (
                  <button 
                    key={i}
                    onClick={() => setSelectedVariant(v)}
                    className={`px-4 py-2 border ${selectedVariant?.name === v.name ? 'border-black bg-black text-white' : 'border-gray-300 hover:border-black'}`}
                  >
                    {v.name}
                  </button>
               ))}
            </div>
         </div>

         <div className="mb-10 text-gray-600 leading-relaxed">
            {product.description}
         </div>

         <button 
           onClick={handleBuyNow}
           className="w-full bg-black text-white py-5 text-lg uppercase tracking-widest hover:bg-gray-800 transition"
         >
           Add to Cart / Buy Now
         </button>
      </div>
    </div>
  );
};

export default DetailProduct;