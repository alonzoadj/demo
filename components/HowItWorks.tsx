
import React from 'react';
import Marquee from './Marquee';

const services = [
  "SEO Strategy", "Meta Ads", "TikTok Content", "Copywriting", "Web Design",
  "Email Marketing", "Brand Identity", "PPC Management", "Growth Hacking",
  "Social Media", "Video Editing", "UGC Sourcing", "Influencer Outreach"
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-32 bg-white relative border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
            The way marketing <span className="text-italics">should've</span> been done
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group relative bg-gray-50 rounded-3xl p-8 border border-gray-100 overflow-hidden flex flex-col h-[400px]">
            <div className="mb-auto">
              <h3 className="text-2xl font-black mb-4">Subscribe</h3>
              <p className="text-gray-600 font-medium">Subscribe to a plan & request as many marketing tasks as you'd like.</p>
            </div>
            <div className="relative mt-8">
               <div className="w-full aspect-video bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                 <div className="h-4 w-1/2 bg-gray-100 rounded mb-4" />
                 <div className="h-4 w-3/4 bg-gray-100 rounded mb-4" />
                 <div className="h-10 w-full bg-black rounded" />
               </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative bg-gray-50 rounded-3xl p-8 border border-gray-100 overflow-hidden flex flex-col h-[400px]">
            <div className="mb-auto">
              <h3 className="text-2xl font-black mb-4">Request</h3>
              <p className="text-gray-600 font-medium">Request whatever you need, from Meta ad creative to full funnel strategies.</p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
              <Marquee items={services.slice(0, 5)} className="mb-2" />
              <Marquee items={services.slice(5, 10)} direction="right" className="mb-2" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative bg-gray-50 rounded-3xl p-8 border border-gray-100 overflow-hidden flex flex-col h-[400px]">
            <div className="mb-auto">
              <h3 className="text-2xl font-black mb-4">Scale</h3>
              <p className="text-gray-600 font-medium">Receive your strategy or assets in just a few business days on average.</p>
            </div>
            <div className="flex justify-center mt-12">
               <div className="relative">
                 <div className="w-32 h-44 bg-white rounded-lg border border-gray-200 rotate-[-15deg] shadow-md absolute left-[-40px] top-4" />
                 <div className="w-32 h-44 bg-white rounded-lg border border-gray-200 rotate-[15deg] shadow-md absolute left-[40px] top-4" />
                 <div className="w-32 h-44 bg-black rounded-lg border border-black shadow-2xl relative z-10 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white rounded-full animate-bounce" />
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* Logos Row */}
        <div className="mt-32 flex flex-wrap justify-center items-center gap-12 grayscale opacity-40">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" className="h-8" alt="Partner" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/1280px-Netflix_2015_logo.svg.png" className="h-8" alt="Partner" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" className="h-8" alt="Partner" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" className="h-8" alt="Partner" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png" className="h-8" alt="Partner" />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
