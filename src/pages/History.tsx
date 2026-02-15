import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';

const History: React.FC = () => {
  const { user, login, orders } = useShop();
  const [inputName, setInputName] = useState('');
  const [inputEmail, setInputEmail] = useState('');

  // Sesi 1: Login Gate
  if (!user) {
      return (
          <div className="pt-32 min-h-screen flex items-center justify-center bg-gray-50 px-4">
              <div className="bg-white p-8 md:p-12 shadow-xl max-w-md w-full">
                  <h1 className="font-serif text-3xl mb-2 text-center">Fondersee Priority</h1>
                  <p className="text-gray-500 text-center mb-8 text-sm">Enter your details to access order history.</p>
                  
                  <div className="space-y-4">
                      <div>
                          <label className="block text-xs uppercase font-bold mb-1">Name</label>
                          <input type="text" className="w-full border border-gray-300 p-3" value={inputName} onChange={e => setInputName(e.target.value)} />
                      </div>
                      <div>
                          <label className="block text-xs uppercase font-bold mb-1">Email</label>
                          <input type="email" className="w-full border border-gray-300 p-3" value={inputEmail} onChange={e => setInputEmail(e.target.value)} />
                      </div>
                      <button 
                        onClick={() => {
                            if(inputName && inputEmail) login(inputName, inputEmail);
                        }}
                        className="w-full bg-black text-white py-4 mt-4 uppercase tracking-widest hover:bg-gray-800"
                      >
                          Access History
                      </button>
                  </div>
              </div>
          </div>
      );
  }

  // Sesi 2: History List
  const userOrders = orders.filter(o => o.email === user.email);

  return (
      <div className="pt-32 pb-20 max-w-5xl mx-auto px-6 min-h-screen">
          <div className="flex justify-between items-center mb-12 border-b pb-4">
            <div>
                <h1 className="font-serif text-3xl">Order History</h1>
                <p className="text-gray-500 mt-1">Welcome back, {user.name}</p>
            </div>
            {/* Opsi logout jika perlu, tapi prompt bilang 'keep stay logged in' */}
          </div>

          {userOrders.length === 0 ? (
              <p className="text-center text-gray-400 py-12">You have no order history yet.</p>
          ) : (
              <div className="space-y-8">
                  {userOrders.map((order) => (
                      <div key={order.id} className="border border-gray-200 p-6 bg-white hover:shadow-lg transition">
                          <div className="flex flex-col md:flex-row justify-between mb-4 border-b border-dashed pb-4">
                              <div>
                                  <span className="font-bold text-lg block">{order.id}</span>
                                  <span className="text-xs text-gray-400">{new Date(order.date).toLocaleDateString()}</span>
                              </div>
                              <div className="text-right mt-2 md:mt-0">
                                  <span className={`px-3 py-1 rounded-full text-xs uppercase font-bold ${order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                                      {order.status}
                                  </span>
                              </div>
                          </div>
                          
                          <div className="space-y-2 mb-4">
                              {order.items.map((item, idx) => (
                                  <div key={idx} className="flex justify-between text-sm">
                                      <span>{item.product_name} ({item.product_variant}) x{item.quantity}</span>
                                      <span>Rp {item.price.toLocaleString()}</span>
                                  </div>
                              ))}
                          </div>

                          <div className="flex justify-between items-center pt-4 bg-gray-50 -mx-6 -mb-6 p-6">
                              <div>
                                  <p className="text-xs text-gray-500 uppercase">Payment</p>
                                  <p className="font-medium capitalize">{order.payment_method}</p>
                              </div>
                              <div className="text-right">
                                  <p className="text-xs text-gray-500 uppercase">Total Paid</p>
                                  <p className="font-serif text-xl font-bold">Rp {order.total_payment.toLocaleString()}</p>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          )}
      </div>
  );
};

export default History;