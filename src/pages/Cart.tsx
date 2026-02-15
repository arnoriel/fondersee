import React from 'react';
import { useShop, type CartItem } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

const Cart: React.FC = () => {
  const { cart, removeFromCart } = useShop();
  const navigate = useNavigate();

  const handleBuyItem = (item: CartItem) => {
    // Navigate to checkout with specific item state
    navigate('/checkout', { state: { items: [item] } });
  };

  if (cart.length === 0) {
     return (
        <div className="pt-40 text-center min-h-[60vh]">
           <h2 className="font-serif text-3xl mb-4">Your Cart is Empty</h2>
           <a href="/" className="underline text-gray-500">Continue Shopping</a>
        </div>
     );
  }

  return (
    <div className="pt-32 max-w-6xl mx-auto px-6 pb-20">
      <h1 className="font-serif text-4xl mb-12">Shopping Cart</h1>
      <div className="space-y-8">
        {cart.map((item, idx) => (
           <div key={idx} className="flex flex-col md:flex-row gap-6 border-b border-gray-100 pb-8 items-center">
              <div className="w-32 h-40 bg-gray-100 flex-shrink-0">
                 <img src={item.selectedVariant.image} className="w-full h-full object-cover" alt={item.name} />
              </div>
              <div className="flex-grow text-center md:text-left">
                 <h3 className="font-serif text-xl">{item.name}</h3>
                 <p className="text-sm text-gray-500 mb-2">{item.brand} — {item.selectedVariant.name}</p>
                 <p className="font-medium">Rp {item.price.toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-4">
                 <button onClick={() => handleBuyItem(item)} className="bg-black text-white px-6 py-3 uppercase text-xs tracking-wider">
                    Buy Now
                 </button>
                 <button onClick={() => removeFromCart(idx)} className="text-gray-400 hover:text-red-500">
                    <Trash2 size={20} />
                 </button>
              </div>
           </div>
        ))}
      </div>
    </div>
  );
};

export default Cart;