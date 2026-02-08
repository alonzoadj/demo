
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import LeadModal from './components/LeadModal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar onCtaClick={openModal} />
      <main>
        <Hero onCtaClick={openModal} />
        <HowItWorks />
        <Benefits />
        <Pricing onCtaClick={openModal} />
        <FAQ onCtaClick={openModal} />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer onCtaClick={openModal} />
      
      <LeadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      {/* ElevenLabs Conversational AI Widget */}
      {React.createElement('elevenlabs-convai', { 
        'agent-id': 'agent_1101kghnxnhgft4897zbf9vz11gr' 
      } as React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & { 'agent-id': string })}
    </div>
  );
};

export default App;
