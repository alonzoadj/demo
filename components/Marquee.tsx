
import React from 'react';

interface MarqueeProps {
  items: string[];
  direction?: 'left' | 'right';
  className?: string;
}

const Marquee: React.FC<MarqueeProps> = ({ items, direction = 'left', className = '' }) => {
  return (
    <div className={`overflow-hidden relative ${className}`}>
      <div className={`animate-marquee pause-on-hover flex space-x-8 py-4 ${direction === 'right' ? 'flex-row-reverse' : ''}`}>
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center space-x-4 bg-white px-6 py-3 rounded-full border border-gray-100 shadow-sm whitespace-nowrap">
            <span className="font-semibold text-gray-800">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
