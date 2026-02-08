
import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onCtaClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onCtaClick }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-full animate-pulse" />
            </div>
            <span className="text-2xl font-black tracking-tighter">BLOOMSCALE</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-6 text-sm font-semibold">
            <a href="#" className="hover:text-gray-600">Login</a>
            <button 
              onClick={onCtaClick}
              className="flex items-center space-x-2 border border-black px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Phone size={16} />
              <span>Book a call</span>
            </button>
            <button 
              onClick={onCtaClick}
              className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-all flex items-center space-x-2"
            >
              <span>See pricing</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
