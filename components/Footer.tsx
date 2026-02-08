
import React from 'react';
import { Calendar } from 'lucide-react';

interface FooterProps {
  onCtaClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onCtaClick }) => {
  return (
    <footer id="book" className="bg-black text-white py-32 relative overflow-hidden">
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-white" />
        <div className="absolute left-3/4 top-0 bottom-0 w-[1px] bg-white" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:flex justify-between gap-12">
          <div className="lg:w-1/2 mb-16 lg:mb-0">
             <div className="flex items-center space-x-2 mb-12">
               <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                 <div className="w-4 h-4 bg-black rounded-full" />
               </div>
               <span className="text-2xl font-black tracking-tighter">BLOOMSCALE</span>
             </div>
             <h2 className="text-5xl sm:text-6xl font-black mb-8 leading-tight">
               See if BloomScale is the right fit for you <span className="text-italics text-gray-400">(it totally is)</span>
             </h2>
             <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-md">
               Schedule a quick, 15-minute guided tour to see how our marketing subscription works.
             </p>
             <div className="flex flex-col gap-4 text-sm font-bold text-gray-500">
                <p>Headquartered in Austin, Texas</p>
                <div className="flex gap-6">
                  <a href="#" className="hover:text-white transition-colors">Terms of service</a>
                  <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                </div>
             </div>
          </div>

          <div className="lg:w-1/2">
             <div className="bg-white text-black p-8 rounded-[2rem] shadow-2xl min-h-[500px] flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-8">
                  <Calendar size={40} />
                </div>
                <h3 className="text-2xl font-black mb-4">Book your 15-min intro</h3>
                <p className="text-gray-500 mb-8 max-w-xs mx-auto font-medium leading-relaxed">
                   BloomScale is currently seeing high demand. Secure your slot for a free growth strategy.
                </p>
                <button 
                  onClick={onCtaClick}
                  className="bg-black text-white px-10 py-4 rounded-xl font-bold hover:scale-105 transition-transform"
                >
                   Schedule Now
                </button>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
