
import React from 'react';
import { Layers, CreditCard, Zap, Crown, Sliders, Lock } from 'lucide-react';

const benefits = [
  {
    title: "Marketing board",
    description: "Easily manage your request queue with a dedicated Trello or Notion board.",
    Icon: Layers,
    iconColor: "text-blue-500",
    color: "bg-blue-50"
  },
  {
    title: "Fixed monthly rate",
    description: "No surprises! Pay the same fixed price each month with no hidden fees.",
    Icon: CreditCard,
    iconColor: "text-purple-500",
    color: "bg-purple-50"
  },
  {
    title: "Fast delivery",
    description: "Get your strategies and creative assets in just a few days on average.",
    Icon: Zap,
    iconColor: "text-amber-500",
    color: "bg-amber-50"
  },
  {
    title: "Top-notch quality",
    description: "Senior-level marketing expertise at your fingertips, whenever you need it.",
    Icon: Crown,
    iconColor: "text-emerald-500",
    color: "bg-emerald-50"
  },
  {
    title: "Flexible and scalable",
    description: "Scale up or down as needed, and pause or cancel your subscription anytime.",
    Icon: Sliders,
    iconColor: "text-rose-500",
    color: "bg-rose-50"
  },
  {
    title: "Unique and all yours",
    description: "Every strategy and creative piece is made especially for you and is 100% yours.",
    Icon: Lock,
    iconColor: "text-indigo-500",
    color: "bg-indigo-50"
  }
];

const Benefits: React.FC = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-24">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600 mb-4">Membership benefits</p>
          <h2 className="text-5xl sm:text-6xl font-black mb-8 leading-tight">
            It's <span className="text-italics">"you'll never go back"</span> better
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            BloomScale replaces unreliable freelancers and expensive agencies for one flat monthly fee, with marketing execution delivered so fast you won't want to go anywhere else.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="group">
              <div className={`${benefit.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <benefit.Icon className={benefit.iconColor} size={32} />
              </div>
              <h3 className="text-xl font-black mb-4">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
