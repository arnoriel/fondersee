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
        {/* Container: px-4 untuk mobile, px-6 untuk desktop */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between relative">
          
          {/* Sisi Kiri: Menu Button */}
          <div className="flex items-center">
            <button 
              onClick={() => setSidebarOpen(true)} 
              className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition"
              aria-label="Open Menu"
            >
              <Menu size={22} className="md:w-6 md:h-6" />
            </button>
          </div>

          {/* Tengah: Logo */}
          {/* Menggunakan absolute center dengan penyesuaian font size agar tidak 'makan tempat' di layar kecil */}
          <Link 
            to="/" 
            className="text-xl md:text-2xl font-serif font-bold tracking-tight absolute left-1/2 transform -translate-x-1/2 whitespace-nowrap"
          >
            Fondersee
          </Link>

          {/* Sisi Kanan: Icons */}
          <div className="flex items-center gap-1 md:gap-4">
            <Link 
              to="/search" 
              className="p-2 hover:bg-gray-100 rounded-full transition"
              aria-label="Search"
            >
              <SearchIcon size={20} className="md:w-[22px] md:h-[22px]" />
            </Link>
            
            <Link 
              to="/history" 
              className="p-2 hover:bg-gray-100 rounded-full transition"
              aria-label="Order History"
            >
              <History size={20} className="md:w-[22px] md:h-[22px]" />
            </Link>
            
            <Link 
              to="/cart" 
              className="p-2 hover:bg-gray-100 rounded-full transition relative"
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={20} className="md:w-[22px] md:h-[22px]" />
              {cart.length > 0 && (
                <span className="absolute top-1 right-1 bg-black text-white text-[10px] min-w-[16px] h-4 flex items-center justify-center rounded-full px-1">
                  {cart.length}
                </span>
              )}
            </Link>
          </div>

        </div>
      </nav>
      
      {/* Sidebar Component */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
};

export default Navbar;