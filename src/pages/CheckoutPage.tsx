import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { type CartItem, useShop, type Order } from '../context/ShopContext';
import { CheckCircle, Loader2 } from 'lucide-react';

const CheckoutPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { placeOrder, user } = useShop();
  const [items, setItems] = useState<CartItem[]>([]);
  
  // Form State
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
      navigate('/cart'); // Redirect if no items passed
    }
  }, [location, navigate]);

  // Calculations
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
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
                quantity: i.quantity,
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

  if (phase === 'processing') {
      return (
          <div className="h-screen flex flex-col items-center justify-center">
              <Loader2 className="animate-spin mb-4" size={48} />
              <h2 className="text-xl font-serif">Processing Secure Payment...</h2>
          </div>
      );
  }

  if (phase === 'success') {
      return (
          <div className="h-screen flex flex-col items-center justify-center bg-black text-white text-center p-8">
              <CheckCircle className="text-green-400 mb-6" size={64} />
              <h1 className="font-serif text-4xl mb-4">Payment Successful.</h1>
              <p className="text-gray-400 mb-8">Thank you, {formData.name}. Your order has been placed.</p>
              <button onClick={() => navigate('/history')} className="bg-white text-black px-8 py-3 uppercase tracking-widest">
                  View Order History
              </button>
          </div>
      );
  }

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
       <h1 className="font-serif text-3xl mb-8">Secure Checkout</h1>
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Form */}
          <div className="lg:col-span-2 space-y-8">
             <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs uppercase font-bold text-gray-500">Full Name</label>
                        <input required type="text" className="w-full border p-3 bg-gray-50" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs uppercase font-bold text-gray-500">Email Address</label>
                        <input required type="email" className="w-full border p-3 bg-gray-50" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-gray-500">Shipping Address</label>
                    <textarea required className="w-full border p-3 bg-gray-50 h-24" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}></textarea>
                </div>

                <div className="space-y-4 pt-4">
                    <h3 className="font-serif text-xl border-b pb-2">Delivery Option</h3>
                    <div className="flex gap-4">
                        <label className={`flex-1 border p-4 cursor-pointer ${formData.delivery === 'standard' ? 'border-black bg-gray-50' : ''}`}>
                            <input type="radio" name="delivery" className="hidden" value="standard" onChange={e => setFormData({...formData, delivery: e.target.value})} defaultChecked />
                            <div className="font-bold">Standard</div>
                            <div className="text-sm text-gray-500">3-5 Days (Rp 20.000)</div>
                        </label>
                        <label className={`flex-1 border p-4 cursor-pointer ${formData.delivery === 'express' ? 'border-black bg-gray-50' : ''}`}>
                            <input type="radio" name="delivery" className="hidden" value="express" onChange={e => setFormData({...formData, delivery: e.target.value})} />
                            <div className="font-bold">Express</div>
                            <div className="text-sm text-gray-500">1-2 Days (Rp 50.000)</div>
                        </label>
                    </div>
                </div>

                 <div className="space-y-4 pt-4">
                    <h3 className="font-serif text-xl border-b pb-2">Payment Method</h3>
                     <select className="w-full border p-3" value={formData.payment} onChange={e => setFormData({...formData, payment: e.target.value})}>
                         <option value="credit_card">Credit Card (Dummy)</option>
                         <option value="bank_transfer">Bank Transfer (BCA/Mandiri)</option>
                         <option value="ewallet">GoPay / OVO</option>
                     </select>
                </div>
             </form>
          </div>

          {/* Right: Summary */}
          <div className="bg-gray-50 p-8 h-fit">
              <h3 className="font-serif text-xl mb-6">Order Summary</h3>
              <div className="space-y-4 mb-8">
                  {items.map((item, i) => (
                      <div key={i} className="flex justify-between text-sm">
                          <span>{item.name} <span className="text-gray-500">x{item.quantity}</span></span>
                          <span>Rp {(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                  ))}
              </div>
              <div className="border-t pt-4 space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between"><span>Subtotal</span><span>Rp {subtotal.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span>Shipping</span><span>Rp {shippingCost.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span>Tax (11%)</span><span>Rp {tax.toLocaleString()}</span></div>
                  <div className="flex justify-between font-bold text-black text-lg pt-4 border-t mt-2">
                      <span>Total</span>
                      <span>Rp {total.toLocaleString()}</span>
                  </div>
              </div>
              <button form="checkout-form" className="w-full bg-black text-white py-4 mt-8 uppercase tracking-widest hover:bg-gray-800 transition">
                  Confirm Payment
              </button>
          </div>
       </div>
    </div>
  );
};

export default CheckoutPage;