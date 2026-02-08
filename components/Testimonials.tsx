
import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CEO at PeakFlow",
    content: "BloomScale has completely transformed how we handle our ad creative. Having a senior marketer on tap for a flat fee is a absolute game-changer.",
    avatar: "https://picsum.photos/100/100?random=20"
  },
  {
    name: "Marcus Thorne",
    role: "Founder of Solas",
    content: "The quality is unmatched. I've worked with top-tier agencies that cost triple this and delivered half as much. Their speed is actually insane.",
    avatar: "https://picsum.photos/100/100?random=21"
  },
  {
    name: "Elena Rodriguez",
    role: "Marketing Director",
    content: "The pause feature is what sold me. We had a gap in our product launch and were able to save our subscription days for when we actually needed them.",
    avatar: "https://picsum.photos/100/100?random=22"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600 mb-4">Success Stories</p>
          <h2 className="text-5xl sm:text-6xl font-black mb-8 leading-tight">
            Loved by <span className="text-italics">world-class</span> founders
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
              <Quote className="text-emerald-100 group-hover:text-emerald-500 transition-colors mb-6" size={40} />
              <p className="text-xl text-gray-700 font-medium leading-relaxed mb-10 italic">
                "{t.content}"
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-50">
                  <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-black text-gray-900">{t.name}</h4>
                  <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
