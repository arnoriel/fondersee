import React from 'react';
import { useShop, type CartItem } from '../context/ShopContext';
import { useNavigate, Link } from 'react-router-dom';
import { Trash2, ArrowLeft } from 'lucide-react';

const Cart: React.FC = () => {
  const { cart, removeFromCart } = useShop();
  const navigate = useNavigate();

  const handleBuyItem = (item: CartItem) => {
    // Navigate to checkout with specific item state
    navigate('/checkout', { state: { items: [item] } });
  };

  if (cart.length === 0) {
     return (
        <div className="pt-40 px-6 text-center min-h-[70vh] flex flex-col items-center justify-center">
           <h2 className="font-serif text-3xl mb-4">Your Cart is Empty</h2>
           <Link to="/search" className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors">
              <ArrowLeft size={18} />
              <span className="underline decoration-1 underline-offset-4">Continue Shopping</span>
           </Link>
        </div>
     );
  }

  return (
    <div className="pt-24 md:pt-32 max-w-4xl mx-auto px-4 md:px-6 pb-20">
      <div className="flex items-baseline justify-between mb-8 md:mb-12 border-b border-gray-100 pb-6">
        <h1 className="font-serif text-3xl md:text-4xl">Shopping Cart</h1>
        <span className="text-sm text-gray-400 uppercase tracking-widest">{cart.length} Items</span>
      </div>

      <div className="space-y-6 md:space-y-8">
        {cart.map((item, idx) => (
           <div key={idx} className="flex gap-4 md:gap-6 border-b border-gray-100 pb-6 md:pb-8 items-start md:items-center">
              
              {/* Image: Ukuran lebih proporsional di mobile */}
              <div className="w-24 h-32 md:w-32 md:h-40 bg-gray-100 flex-shrink-0">
                 <img 
                    src={item.selectedVariant.image} 
                    className="w-full h-full object-cover" 
                    alt={item.name} 
                 />
              </div>

              {/* Info: Tetap rata kiri agar rapi di HP */}
              <div className="flex-grow flex flex-col justify-between self-stretch">
                 <div>
                    <h3 className="font-serif text-lg md:text-xl leading-tight mb-1">{item.name}</h3>
                    <p className="text-[10px] md:text-sm text-gray-400 uppercase tracking-wider mb-2">
                       {item.brand} <span className="mx-1 md:mx-2">•</span> {item.selectedVariant.name}
                    </p>
                    <p className="font-medium text-sm md:text-base">
                       Rp {item.price.toLocaleString('id-ID')}
                    </p>
                 </div>

                 {/* Action Buttons: Berjajar rapi di bawah info pada mobile */}
                 <div className="flex items-center gap-3 mt-4 md:mt-0">
                    <button 
                       onClick={() => handleBuyItem(item)} 
                       className="flex-grow md:flex-none bg-black text-white px-5 md:px-8 py-2.5 md:py-3 uppercase text-[10px] md:text-xs tracking-[0.2em] font-bold hover:bg-gray-800 transition-colors"
                    >
                       Buy Now
                    </button>
                    <button 
                       onClick={() => removeFromCart(idx)} 
                       className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all rounded-full"
                       aria-label="Remove item"
                    >
                       <Trash2 size={18} />
                    </button>
                 </div>
              </div>

           </div>
        ))}
      </div>

      {/* Summary Section Singkat */}
      <div className="mt-12 p-6 bg-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-sm italic">Shipping and taxes calculated at checkout.</p>
        <Link to="/search" className="text-xs uppercase tracking-widest font-bold underline underline-offset-4">
          Add More Items
        </Link>
      </div>
    </div>
  );
};

export default Cart;