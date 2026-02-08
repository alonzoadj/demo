
import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden border-b border-gray-100">
      {/* Grid Lines Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute left-1/4 top-0 bottom-0 w-[1px] grid-line" />
        <div className="absolute left-3/4 top-0 bottom-0 w-[1px] grid-line" />
        <div className="absolute left-0 right-0 top-1/3 h-[1px] grid-line" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex items-center justify-between gap-12">
          {/* Left Column */}
          <div className="lg:w-1/2 mb-16 lg:mb-0">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles size={14} />
              <span>Available for 3 new clients</span>
            </div>
            <h1 className="text-6xl sm:text-7xl font-black leading-tight mb-8">
              Marketing subscriptions for <span className="text-italics text-gray-400">everyone</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-lg mb-10 leading-relaxed">
              Scale your brand with expert strategy, creative content, and high-performance ads. <span className="font-bold text-black underline decoration-2">Pause or cancel anytime.</span>
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={onCtaClick}
                className="bg-black text-white px-8 py-4 rounded-xl text-lg font-bold hover:scale-105 transition-transform text-center"
              >
                Get Started
              </button>
              <button 
                onClick={onCtaClick}
                className="bg-white border-2 border-black text-black px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-50 transition-all text-center"
              >
                Book a Call
              </button>
            </div>
          </div>

          {/* Right Column - Membership Card */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative group w-full max-w-md">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-white border border-gray-200 rounded-2xl p-8 shadow-2xl overflow-hidden">
                {/* Card Header */}
                <div className="flex justify-between items-start mb-12">
                  <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                    <div className="w-6 h-6 bg-white rounded-full" />
                  </div>
                  <div className="bg-gray-100 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                    MEMBER PASS
                  </div>
                </div>

                <div className="mb-12">
                  <h3 className="text-3xl font-black mb-2">BloomScale</h3>
                  <p className="text-gray-500 font-medium">One subscription to rule them all.</p>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={onCtaClick}
                    className="w-full bg-black text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-2"
                  >
                    <span>See Pricing</span>
                    <ArrowRight size={18} />
                  </button>
                  <button 
                    onClick={onCtaClick}
                    className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-3 text-left">
                      <div className="w-10 h-10 rounded-full bg-white border border-gray-200 overflow-hidden">
                        <img src="https://picsum.photos/100/100?random=1" alt="Avatar" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Book a 15-min intro</p>
                        <p className="text-xs text-gray-400">Schedule now</p>
                      </div>
                    </div>
                    <ArrowRight size={16} className="text-gray-400" />
                  </button>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-emerald-400 rounded-full blur-3xl opacity-20" />
                <div className="absolute -left-12 -top-12 w-32 h-32 bg-blue-400 rounded-full blur-3xl opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
