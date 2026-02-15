import React from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay */}
      <div className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={onClose} />
      
      {/* Panel */}
      <div className={`fixed top-0 left-0 h-full w-80 bg-white z-50 transform transition-transform duration-300 shadow-2xl ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-8 h-full flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-12">
              <span className="font-serif text-2xl font-bold tracking-tighter">Fondersee.</span>
              <button onClick={onClose}><X size={24} /></button>
            </div>
            <nav className="flex flex-col gap-6 text-xl font-medium">
              <Link to="/" onClick={onClose} className="hover:pl-2 transition-all">Home</Link>
              <Link to="/search" onClick={onClose} className="hover:pl-2 transition-all">All Products</Link>
              <Link to="/about" onClick={onClose} className="hover:pl-2 transition-all">About</Link>
            </nav>
          </div>
          <div className="text-sm text-gray-400">
            <p>© 2026 Fondersee Inc.</p>
            <p>Bandung, Indonesia</p>
            <p className="mt-2 text-xs">Premium Quality Goods</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;