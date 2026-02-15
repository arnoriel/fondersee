import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { type CartItem, useShop, type Order } from '../context/ShopContext';
import { CheckCircle, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react';

const CheckoutPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { placeOrder, user } = useShop();
  const [items, setItems] = useState<CartItem[]>([]);
  
  const [formData, setFormData] = useState({
      name: user?.name || '',
      email: user?.email || '',
      address: '',
      delivery: 'standard',
      payment: 'credit_card'
  });

  const [phase, setPhase] = useState<'form' | 'processing' | 'success'>('form');

  useEffect(() => {
    if (location.state?.items) {
      setItems(location.state.items);
    } else {
      navigate('/cart');
    }
    window.scrollTo(0, 0);
  }, [location, navigate, phase]);

  const subtotal = items.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const shippingCost = formData.delivery === 'express' ? 50000 : 20000;
  const tax = subtotal * 0.11;
  const total = subtotal + shippingCost + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhase('processing');
    
    setTimeout(() => {
        const newOrder: Order = {
            id: `ORD-${Date.now()}`,
            date: new Date().toISOString(),
            name: formData.name,
            email: formData.email,
            items: items.map(i => ({ 
                product_name: i.name, 
                product_variant: i.selectedVariant.name, 
                quantity: i.quantity || 1,
                price: i.price 
            })),
            delivery_option: formData.delivery,
            payment_method: formData.payment,
            total_payment: total,
            status: 'Processing'
        };
        placeOrder(newOrder);
        setPhase('success');
    }, 2000);
  };

  // --- Reusable Summary Component ---
  const OrderSummary = ({ isMobile = false }) => (
    <div className={`${isMobile ? 'bg-gray-50 p-6 my-10 lg:hidden' : 'bg-gray-50 p-6 md:p-8 sticky top-24 hidden lg:block'}`}>
        <h3 className="font-serif text-xl mb-6 flex items-center justify-between">
            Your Order
            <span className="text-[10px] font-sans uppercase tracking-widest text-gray-400">{items.length} items</span>
        </h3>
        
        <div className="max-h-40 overflow-y-auto mb-6 pr-2 space-y-4 border-b pb-6">
            {items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                    <div className="flex flex-col">
                        <span className="font-medium">{item.name}</span>
                        <span className="text-[10px] text-gray-400 uppercase tracking-tighter">{item.selectedVariant.name} x{item.quantity || 1}</span>
                    </div>
                    <span className="font-light text-gray-600">Rp {(item.price * (item.quantity || 1)).toLocaleString('id-ID')}</span>
                </div>
            ))}
        </div>

        <div className="space-y-3 text-sm text-gray-600">
            <div className="flex justify-between"><span>Subtotal</span><span>Rp {subtotal.toLocaleString('id-ID')}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>Rp {shippingCost.toLocaleString('id-ID')}</span></div>
            <div className="flex justify-between italic text-[11px]"><span>Tax (11%)</span><span>Rp {tax.toLocaleString('id-ID')}</span></div>
            <div className="flex justify-between font-bold text-black text-xl pt-6 border-t mt-4">
                <span>Total</span>
                <span>Rp {total.toLocaleString('id-ID')}</span>
            </div>
        </div>

        {/* Hanya tampilkan tombol bayar di versi desktop sidebar */}
        {!isMobile && (
            <div className="mt-8 space-y-4">
                <button 
                    form="checkout-form" 
                    className="w-full bg-black text-white py-5 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-gray-900 transition-all flex items-center justify-center gap-2"
                >
                    <ShieldCheck size={16} /> Place Order
                </button>
                <p className="text-[9px] text-center text-gray-400 uppercase tracking-widest">Secure encrypted transaction</p>
            </div>
        )}
    </div>
  );

  if (phase === 'processing') {
      return (
          <div className="h-screen flex flex-col items-center justify-center px-6 text-center">
              <Loader2 className="animate-spin mb-6 text-gray-400" size={48} />
              <h2 className="text-2xl font-serif italic text-black">Finalizing your order...</h2>
          </div>
      );
  }

  if (phase === 'success') {
      return (
          <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white text-center p-6">
                <CheckCircle className="text-white mb-8 mx-auto" size={80} strokeWidth={1} />
                <h1 className="font-serif text-4xl md:text-6xl mb-6">Confirmed.</h1>
                <p className="text-gray-400 mb-12 max-w-md mx-auto leading-relaxed">
                  Thank you, {formData.name}. Your intentional choice has been recorded.
                </p>
                <button 
                  onClick={() => navigate('/history')} 
                  className="w-full sm:w-auto border border-white px-12 py-4 uppercase tracking-[0.3em] text-[10px] hover:bg-white hover:text-black transition-all duration-500"
                >
                    View Order History
                </button>
          </div>
      );
  }

  return (
    <div className="pt-24 md:pt-32 pb-20 max-w-7xl mx-auto px-4 md:px-6">
       <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-black mb-8 transition-colors text-sm uppercase tracking-widest font-bold">
          <ArrowLeft size={16} /> Back
       </button>
       
       <h1 className="font-serif text-3xl md:text-4xl mb-10 px-2">Checkout</h1>
       
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
          <div className="lg:col-span-2">
             <form id="checkout-form" onSubmit={handleSubmit} className="space-y-10">
                {/* --- 1. Contact Info --- */}
                <section className="space-y-6">
                    <h3 className="font-serif text-xl border-b pb-4">Contact Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Full Name</label>
                            <input required type="text" className="w-full border-b border-gray-200 p-3 focus:border-black outline-none transition-colors text-base" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Email Address</label>
                            <input required type="email" className="w-full border-b border-gray-200 p-3 focus:border-black outline-none transition-colors text-base" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                        </div>
                    </div>
                </section>

                {/* --- 2. Mobile Summary (Injected Here) --- */}
                <OrderSummary isMobile={true} />

                {/* --- 3. Shipping Details --- */}
                <section className="space-y-6">
                    <h3 className="font-serif text-xl border-b pb-4">Shipping Details</h3>
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Complete Address</label>
                        <textarea required className="w-full border border-gray-100 p-3 bg-gray-50 h-28 focus:border-black outline-none transition-colors text-base resize-none" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}></textarea>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                        <label className={`group flex flex-col border p-5 cursor-pointer transition-all ${formData.delivery === 'standard' ? 'border-black bg-gray-50 shadow-sm' : 'border-gray-100 hover:border-gray-300'}`}>
                            <input type="radio" name="delivery" className="hidden" value="standard" onChange={e => setFormData({...formData, delivery: e.target.value})} checked={formData.delivery === 'standard'} />
                            <span className="text-[10px] uppercase font-bold tracking-widest mb-1">Standard Delivery</span>
                            <span className="text-sm text-gray-500 italic">3-5 Business Days</span>
                            <span className="text-sm font-bold mt-3">Rp 20.000</span>
                        </label>
                        <label className={`group flex flex-col border p-5 cursor-pointer transition-all ${formData.delivery === 'express' ? 'border-black bg-gray-50 shadow-sm' : 'border-gray-100 hover:border-gray-300'}`}>
                            <input type="radio" name="delivery" className="hidden" value="express" onChange={e => setFormData({...formData, delivery: e.target.value})} checked={formData.delivery === 'express'} />
                            <span className="text-[10px] uppercase font-bold tracking-widest mb-1">Express Courier</span>
                            <span className="text-sm text-gray-500 italic">1-2 Business Days</span>
                            <span className="text-sm font-bold mt-3">Rp 50.000</span>
                        </label>
                    </div>
                </section>

                {/* --- 4. Payment --- */}
                <section className="space-y-6">
                    <h3 className="font-serif text-xl border-b pb-4">Payment Method</h3>
                     <div className="relative">
                        <select className="w-full border border-gray-100 p-4 bg-gray-50 appearance-none outline-none focus:border-black transition-colors text-sm" value={formData.payment} onChange={e => setFormData({...formData, payment: e.target.value})}>
                            <option value="credit_card">Credit Card / Debit</option>
                            <option value="bank_transfer">Virtual Account (BCA/Mandiri)</option>
                            <option value="ewallet">E-Wallet (GoPay/OVO)</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">▼</div>
                     </div>
                </section>

                {/* Tombol Bayar Mobile (Hanya muncul di mobile bawah) */}
                <div className="lg:hidden pt-4">
                    <button 
                        type="submit"
                        className="w-full bg-black text-white py-5 uppercase tracking-[0.2em] text-xs font-bold hover:bg-gray-900 shadow-xl"
                    >
                        Place Order • Rp {total.toLocaleString('id-ID')}
                    </button>
                </div>
             </form>
          </div>

          {/* --- Right: Desktop Summary --- */}
          <div className="hidden lg:block">
            <OrderSummary isMobile={false} />
          </div>
       </div>
    </div>
  );
};

export default CheckoutPage;