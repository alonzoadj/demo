
import React, { useState } from 'react';
import { X, Send, Loader2, CheckCircle2 } from 'lucide-react';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LeadModal: React.FC<LeadModalProps> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setTimeout(() => {
          onClose();
          setStatus('idle');
          setFormData({ name: '', email: '', website: '', message: '' });
        }, 3000);
      } else {
        throw new Error('Failed to send to GoHighLevel');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-8 sm:p-12">
          {status === 'success' ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-3xl font-black mb-4">Request Sent!</h3>
              <p className="text-gray-500 font-medium">We'll reach out within 24 hours to schedule your strategy session.</p>
            </div>
          ) : (
            <>
              <div className="mb-10">
                <h3 className="text-4xl font-black mb-2">Get Started</h3>
                <p className="text-gray-500 font-medium">Tell us about your brand and let's scale.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Full Name</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-3.5 focus:ring-2 focus:ring-black outline-none transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Work Email</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@company.com"
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-3.5 focus:ring-2 focus:ring-black outline-none transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Website URL</label>
                  <input
                    required
                    type="url"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    placeholder="https://yourbrand.com"
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-3.5 focus:ring-2 focus:ring-black outline-none transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Tell us about your goals</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="What are you looking to achieve?"
                    rows={3}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-3.5 focus:ring-2 focus:ring-black outline-none transition-all font-medium resize-none"
                  />
                </div>

                <button
                  disabled={status === 'submitting'}
                  type="submit"
                  className="w-full bg-black text-white py-5 rounded-2xl text-lg font-black flex items-center justify-center space-x-3 hover:bg-gray-800 transition-all disabled:opacity-50 mt-4 shadow-xl shadow-black/10"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Request</span>
                      <Send size={18} />
                    </>
                  )}
                </button>

                {status === 'error' && (
                  <p className="text-red-500 text-center font-bold text-xs">Submission failed. Please try again or contact support.</p>
                )}
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeadModal;
