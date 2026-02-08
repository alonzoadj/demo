
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQItem } from '../types';

const faqItems: FAQItem[] = [
  {
    question: "How fast will I receive my marketing assets?",
    answer: "On average, most creative requests (ads, landing pages, copy) are completed in just two to three business days. However, complex strategy documents or full-scale funnel builds can take longer."
  },
  {
    question: "How does onboarding work?",
    answer: "Subscribe to a plan and we'll quickly add you to your very own Notion or Trello workspace. This process usually takes about an hour. Once you're in, you can start dropping requests immediately."
  },
  {
    question: "Is there a limit to how many requests I can make?",
    answer: "Once subscribed, you're able to add as many marketing requests to your queue as you'd like, and they will be delivered one by one (or based on your active slots if you're on a custom plan)."
  },
  {
    question: "How does the pause feature work?",
    answer: "Billing cycles are based on a 31-day period. If you sign up and use the service for 20 days, and then decide to pause, the billing cycle will be paused and you'll have 11 days of service remaining to be used anytime in the future."
  },
  {
    question: "What if I only have a single project?",
    answer: "That's fine! You can pause your subscription once your project is completed and return when you have additional marketing needs. There's no need to let the remainder of your subscription go to waste."
  }
];

interface FAQProps {
  onCtaClick: () => void;
}

const FAQ: React.FC<FAQProps> = ({ onCtaClick }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex gap-12">
          <div className="lg:w-1/2 mb-16 lg:mb-0">
            <h2 className="text-6xl font-black leading-tight mb-8">
              <span className="text-italics">Frequently</span> asked questions
            </h2>
            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-8 max-w-sm">
               <div className="flex items-center space-x-4 mb-8">
                 <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg">
                   <img src="https://picsum.photos/100/100?random=10" alt="Founder" />
                 </div>
                 <div>
                    <p className="font-black">Book a 15-min call</p>
                    <p className="text-gray-400 text-sm">Founder guided tour</p>
                 </div>
               </div>
               <button 
                onClick={onCtaClick}
                className="w-full bg-black text-white py-4 rounded-xl font-bold"
               >
                Book now
               </button>
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="divide-y divide-gray-100">
              {faqItems.map((item, idx) => (
                <div key={idx} className="py-6">
                  <button
                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                    className="w-full flex justify-between items-center text-left hover:text-emerald-600 transition-colors"
                  >
                    <span className="text-xl font-black">{item.question}</span>
                    {openIndex === idx ? <ChevronUp /> : <ChevronDown />}
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openIndex === idx ? 'max-h-[500px] mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-gray-600 leading-relaxed font-medium">{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
