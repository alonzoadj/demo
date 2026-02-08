
import React, { useState } from 'react';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('submitting');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setStatus('success');
        setEmail('');
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        throw new Error('Newsletter submission failed');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section className="bg-black py-28 relative overflow-hidden">
      {/* Decorative radial gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-900/20 via-transparent to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-emerald-500 font-black uppercase tracking-[0.3em] text-[10px] mb-8">Weekly Marketing Strategy</p>
          <h2 className="text-5xl sm:text-7xl font-black text-white mb-8 leading-tight">
            Scale your <span className="text-italics text-gray-500">inbox</span>
          </h2>
          <p className="text-gray-400 text-lg font-medium mb-12 leading-relaxed">
            Join 5,000+ founders getting our private playbooks on Meta ads, SEO, and brand scaling. One email, pure value.
          </p>

          {status === 'success' ? (
            <div className="flex flex-col items-center animate-in fade-in zoom-in duration-500 py-4">
              <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={32} />
              </div>
              <p className="text-white font-black text-2xl">Welcome to the club!</p>
              <p className="text-gray-500 mt-2 font-medium">Check your inbox for your first scaling playbook.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative group max-w-lg mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="flex-grow bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-gray-600 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all text-lg font-medium"
                />
                <button
                  disabled={status === 'submitting'}
                  type="submit"
                  className="bg-white text-black px-10 py-5 rounded-2xl font-black text-lg hover:bg-emerald-500 hover:text-black transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-2xl shadow-white/5"
                >
                  {status === 'submitting' ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <>
                      <span>Join</span>
                      <Send size={18} />
                    </>
                  )}
                </button>
              </div>
              {status === 'error' && (
                <p className="absolute -bottom-8 left-0 right-0 text-red-500 text-sm font-bold">
                  Failed to subscribe. Please try again.
                </p>
              )}
            </form>
          )}

          <div className="mt-16 pt-16 border-t border-white/5">
            <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.2em]">
              Trusted by 100+ high-growth brands
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
