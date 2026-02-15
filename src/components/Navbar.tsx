import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, ShoppingBag, Search as SearchIcon, History } from 'lucide-react';
import Sidebar from './Sidebar';
import { useShop } from '../context/ShopContext';

const Navbar: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const { cart } = useShop();

  return (
    <>
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-30 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="p-2 hover:bg-gray-100 rounded-full transition">
            <Menu size={24} />
          </button>

          <Link to="/" className="text-2xl font-serif font-bold tracking-tight absolute left-1/2 transform -translate-x-1/2">
            Fondersee
          </Link>

          <div className="flex items-center gap-4">
            <Link to="/search" className="p-2 hover:bg-gray-100 rounded-full transition">
              <SearchIcon size={22} />
            </Link>
            <Link to="/history" className="p-2 hover:bg-gray-100 rounded-full transition">
              <History size={22} />
            </Link>
            <Link to="/cart" className="p-2 hover:bg-gray-100 rounded-full transition relative">
              <ShoppingBag size={22} />
              {cart.length > 0 && (
                <span className="absolute top-1 right-1 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
};

export default Navbar;