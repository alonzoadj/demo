
import React from 'react';
import { Check, Info, ArrowRight } from 'lucide-react';

interface PricingProps {
  onCtaClick: () => void;
}

const Pricing: React.FC<PricingProps> = ({ onCtaClick }) => {
  return (
    <section id="pricing" className="py-32 bg-gray-50 border-y border-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Pricing</p>
          <h2 className="text-5xl sm:text-7xl font-black mb-4 leading-tight">
            One subscription, <span className="text-italics">endless possibilities</span>
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          {/* Main Plan Card */}
          <div className="lg:w-2/3 bg-white border border-gray-200 rounded-[2.5rem] p-12 shadow-sm relative overflow-hidden flex flex-col">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h3 className="text-3xl font-black mb-2">Standard Club</h3>
                <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">Pause or cancel anytime</p>
              </div>
              <div className="text-right">
                <span className="text-5xl font-black">$4,995</span>
                <span className="text-gray-400 font-bold">/mo</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 mb-12 flex-grow">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Check size={20} className="text-emerald-500 shrink-0" />
                  <span className="font-bold">One request at a time</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check size={20} className="text-emerald-500 shrink-0" />
                  <span className="font-bold">Avg. 48-72 hour delivery</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check size={20} className="text-emerald-500 shrink-0" />
                  <span className="font-bold">Unlimited social media assets</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check size={20} className="text-emerald-500 shrink-0" />
                  <span className="font-bold">Meta & TikTok ad management</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Check size={20} className="text-emerald-500 shrink-0" />
                  <span className="font-bold">Full copywriting support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check size={20} className="text-emerald-500 shrink-0" />
                  <span className="font-bold">Landing page optimization</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check size={20} className="text-emerald-500 shrink-0" />
                  <span className="font-bold">Strategy & audit sessions</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check size={20} className="text-emerald-500 shrink-0" />
                  <span className="font-bold">Pause or cancel anytime</span>
                </div>
              </div>
            </div>

            <div className="mt-auto">
              <button 
                onClick={onCtaClick}
                className="w-full bg-black text-white py-6 rounded-2xl text-xl font-black hover:bg-gray-800 transition-all"
              >
                Join BloomScale today
              </button>
            </div>
          </div>

          {/* Side Info Cards */}
          <div className="lg:w-1/3 flex flex-col gap-8">
            <div className="bg-white border border-gray-200 rounded-[2rem] p-8 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center">
                   <Info size={16} className="text-emerald-600" />
                </div>
                <h4 className="text-lg font-black">Pause anytime</h4>
              </div>
              <p className="text-gray-600 leading-relaxed font-medium">Temporarily pause your subscription anytime, no sweat. We bank your unused days.</p>
            </div>
            
            <div className="bg-black text-white rounded-[2rem] p-8 shadow-xl relative overflow-hidden">
               <div className="relative z-10">
                  <h4 className="text-lg font-black mb-4">Prefer to trial?</h4>
                  <p className="text-gray-400 font-medium mb-8 leading-relaxed">Not sure yet? Book a free strategy call to see how we can transform your growth.</p>
                  <button 
                    onClick={onCtaClick}
                    className="text-white font-black flex items-center space-x-2 group w-full text-left"
                  >
                    <span>Book a strategy call</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>
               <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/5 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
