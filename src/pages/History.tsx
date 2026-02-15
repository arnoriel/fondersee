import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Package, Clock, CheckCircle2 } from 'lucide-react';

const History: React.FC = () => {
  const { user, login, orders } = useShop();
  const [inputName, setInputName] = useState('');
  const [inputEmail, setInputEmail] = useState('');

  // Sesi 1: Login Gate (Optimized for Mobile)
  if (!user) {
      return (
          <div className="pt-20 min-h-screen flex items-center justify-center bg-gray-50 px-4">
              <div className="bg-white p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] max-w-md w-full rounded-sm">
                  <div className="text-center mb-10">
                    <h1 className="font-serif text-3xl mb-3">Priority Access</h1>
                    <div className="w-12 h-[1px] bg-black mx-auto mb-4"></div>
                    <p className="text-gray-400 text-sm leading-relaxed">Please identify yourself to retrieve your order archives.</p>
                  </div>
                  
                  <div className="space-y-5">
                      <div className="group">
                          <label className="block text-[10px] uppercase font-bold mb-2 tracking-[0.2em] text-gray-400 group-focus-within:text-black transition-colors">Name</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Azriel"
                            className="w-full border-b border-gray-200 p-3 outline-none focus:border-black transition-colors bg-transparent text-base" 
                            value={inputName} 
                            onChange={e => setInputName(e.target.value)} 
                          />
                      </div>
                      <div className="group">
                          <label className="block text-[10px] uppercase font-bold mb-2 tracking-[0.2em] text-gray-400 group-focus-within:text-black transition-colors">Email Address</label>
                          <input 
                            type="email" 
                            placeholder="azriel@example.com"
                            className="w-full border-b border-gray-200 p-3 outline-none focus:border-black transition-colors bg-transparent text-base" 
                            value={inputEmail} 
                            onChange={e => setInputEmail(e.target.value)} 
                          />
                      </div>
                      <button 
                        onClick={() => {
                            if(inputName && inputEmail) login(inputName, inputEmail);
                        }}
                        className="w-full bg-black text-white py-5 mt-6 uppercase text-[10px] font-bold tracking-[0.3em] hover:bg-gray-800 transition-all shadow-lg active:scale-[0.98]"
                      >
                          Enter Archive
                      </button>
                  </div>
              </div>
          </div>
      );
  }

  // Sesi 2: History List
  const userOrders = orders.filter(o => o.email === user.email);

  return (
      <div className="pt-24 md:pt-32 pb-20 max-w-4xl mx-auto px-4 md:px-6 min-h-screen">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 border-b border-gray-100 pb-8 gap-4">
            <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400">Account</span>
                <h1 className="font-serif text-3xl md:text-4xl">Order History</h1>
            </div>
            <div className="text-sm">
                <p className="text-gray-500">Member: <span className="text-black font-medium">{user.name}</span></p>
            </div>
          </div>

          {userOrders.length === 0 ? (
              <div className="text-center py-20 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                  <Package className="mx-auto text-gray-300 mb-4" size={40} strokeWidth={1} />
                  <p className="text-gray-400 italic">You have no order history yet.</p>
              </div>
          ) : (
              <div className="space-y-6 md:space-y-8">
                  {userOrders.map((order) => (
                      <div key={order.id} className="border border-gray-100 bg-white hover:border-black transition-all duration-300 group">
                          {/* Card Header */}
                          <div className="p-5 md:p-6 flex flex-col sm:flex-row justify-between gap-4 border-b border-gray-50">
                              <div className="flex items-center gap-4">
                                  <div className="bg-gray-50 p-3 rounded-full">
                                      <Clock size={20} className="text-gray-400" />
                                  </div>
                                  <div>
                                      <span className="font-bold text-sm tracking-widest block">{order.id}</span>
                                      <span className="text-[10px] text-gray-400 uppercase tracking-wider">{new Date(order.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                                  </div>
                              </div>
                              <div className="flex items-center">
                                  <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] uppercase font-bold tracking-widest ${
                                    order.status === 'Processing' 
                                    ? 'bg-orange-50 text-orange-600' 
                                    : 'bg-green-50 text-green-600'
                                  }`}>
                                      <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${order.status === 'Processing' ? 'bg-orange-600' : 'bg-green-600'}`} />
                                      {order.status}
                                  </span>
                              </div>
                          </div>
                          
                          {/* Items List */}
                          <div className="p-5 md:p-6 space-y-4">
                              {order.items.map((item, idx) => (
                                  <div key={idx} className="flex justify-between items-start text-sm">
                                      <div className="flex flex-col">
                                          <span className="font-medium text-gray-900">{item.product_name}</span>
                                          <span className="text-xs text-gray-400 italic">{item.product_variant} × {item.quantity}</span>
                                      </div>
                                      <span className="font-medium">Rp {item.price.toLocaleString('id-ID')}</span>
                                  </div>
                              ))}
                          </div>

                          {/* Card Footer */}
                          <div className="flex justify-between items-center p-5 md:p-6 bg-gray-50/50 border-t border-gray-50">
                              <div>
                                  <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mb-1">Method</p>
                                  <p className="text-xs font-bold uppercase tracking-tighter">{order.payment_method.replace('_', ' ')}</p>
                              </div>
                              <div className="text-right">
                                  <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mb-1">Total Payment</p>
                                  <p className="font-serif text-lg font-bold">Rp {order.total_payment.toLocaleString('id-ID')}</p>
                              </div>
                          </div>
                          
                          {/* Mobile Detail Link Hint */}
                          <div className="md:hidden border-t border-gray-50 p-3 text-center">
                             <span className="text-[9px] uppercase tracking-widest text-gray-300 flex items-center justify-center gap-1">
                                Order Details Secured <CheckCircle2 size={10} />
                             </span>
                          </div>
                      </div>
                  ))}
              </div>
          )}
      </div>
  );
};

export default History;