import React from 'react';
import { Link } from 'react-router-dom';
import { X, Instagram, Twitter, Mail } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay: Sedikit lebih gelap untuk fokus ke sidebar */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-500 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`} 
        onClick={onClose} 
      />
      
      {/* Panel: Lebar dinamis (hampir full di mobile, fixed di desktop) */}
      <div className={`fixed top-0 left-0 h-full w-[85%] sm:w-80 bg-white z-50 transform transition-transform duration-500 ease-[cubic-bezier(0.32,0,0.07,1)] shadow-2xl ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6 md:p-8 h-full flex flex-col justify-between overflow-y-auto">
          <div>
            {/* Header Sidebar */}
            <div className="flex justify-between items-center mb-10 md:mb-12">
              <span className="font-serif text-2xl font-bold tracking-tighter">Fondersee.</span>
              <button 
                onClick={onClose} 
                className="p-2 -mr-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Close Menu"
              >
                <X size={24} />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-1 text-lg md:text-xl font-medium">
              <Link 
                to="/" 
                onClick={onClose} 
                className="py-3 px-2 hover:bg-gray-50 hover:pl-4 rounded-lg transition-all duration-300 border-b border-gray-50 md:border-none"
              >
                Home
              </Link>
              <Link 
                to="/search" 
                onClick={onClose} 
                className="py-3 px-2 hover:bg-gray-50 hover:pl-4 rounded-lg transition-all duration-300 border-b border-gray-50 md:border-none"
              >
                All Products
              </Link>
              <Link 
                to="/history" 
                onClick={onClose} 
                className="py-3 px-2 hover:bg-gray-50 hover:pl-4 rounded-lg transition-all duration-300 border-b border-gray-50 md:border-none"
              >
                My Orders
              </Link>
              <Link 
                to="/about" 
                onClick={onClose} 
                className="py-3 px-2 hover:bg-gray-50 hover:pl-4 rounded-lg transition-all duration-300"
              >
                About
              </Link>
            </nav>
          </div>

          {/* Footer Sidebar: Ditambah Social Icons agar tidak kosong */}
          <div className="space-y-6">
            <div className="flex gap-4 text-gray-600">
              <Instagram size={20} className="cursor-pointer hover:text-black transition-colors" />
              <Twitter size={20} className="cursor-pointer hover:text-black transition-colors" />
              <Mail size={20} className="cursor-pointer hover:text-black transition-colors" />
            </div>
            
            <div className="text-sm text-gray-400">
              <p className="font-semibold text-gray-900 mb-1">© 2026 Fondersee Inc.</p>
              <p>Bandung, Indonesia</p>
              <p className="mt-2 text-[10px] uppercase tracking-widest text-gray-300">Premium Quality Goods</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;