import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Crosshair, Fingerprint, CalendarDays, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Contact = () => {
  return (
    <div className="w-full relative min-h-screen bg-sapforce-bg flex items-center justify-center py-32 overflow-hidden">
      {/* Background Mesh and Glows */}
      <div className="absolute top-0 left-0 w-full h-full grid-bg opacity-30 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-sapforce-accent rounded-full blur-[180px] opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Form Side */}
          <div className="w-full">
            <motion.div 
              initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}
              className="glass-card p-12 md:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden border-black/5"
            >
              <div className="relative z-10 mb-12">
                <div className="inline-flex items-center gap-2 mb-6">
                  <span className="w-2.5 h-2.5 rounded-full bg-sapforce-accent animate-pulse shadow-[0_0_15px_rgba(217,255,67,0.8)]"></span>
                  <span className="text-[10px] font-sans font-black text-black tracking-[0.4em] uppercase">SYSTEM ONLINE</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-display text-black mb-4 tracking-tighter uppercase leading-none italic">Initialize <br/>Consultation.</h2>
                <p className="text-gray-500 font-sans font-medium text-lg">Targeted routing to quantitative specialists.</p>
              </div>
              
              <form className="relative z-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-sans font-black text-gray-400 uppercase tracking-widest pl-2">Given Name</label>
                    <input type="text" className="w-full bg-white/50 border border-black/5 rounded-3xl px-6 py-5 font-sans text-black placeholder:text-gray-300 focus:outline-none focus:border-black focus:bg-white transition-all shadow-sm" placeholder="John" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-sans font-black text-gray-400 uppercase tracking-widest pl-2">Surname</label>
                    <input type="text" className="w-full bg-white/50 border border-black/5 rounded-3xl px-6 py-5 font-sans text-black placeholder:text-gray-300 focus:outline-none focus:border-black focus:bg-white transition-all shadow-sm" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-[10px] font-sans font-black text-gray-400 uppercase tracking-widest pl-2">Institutional ID (Email)</label>
                  <input type="email" className="w-full bg-white/50 border border-black/5 rounded-3xl px-6 py-5 font-sans text-black placeholder:text-gray-300 focus:outline-none focus:border-black focus:bg-white transition-all shadow-sm" placeholder="executive@firm.com" />
                </div>
                
                <div className="space-y-3">
                  <label className="text-[10px] font-sans font-black text-gray-400 uppercase tracking-widest pl-2">Primary Mandate Selection</label>
                  <div className="relative">
                    <select className="w-full bg-white/50 border border-black/5 rounded-3xl px-6 py-5 font-sans text-black focus:outline-none focus:border-black focus:bg-white transition-all appearance-none cursor-pointer shadow-sm">
                      <option value="valuation">Multi-Industry Valuation Model</option>
                      <option value="training">Proprietary AI Sovereign Training</option>
                      <option value="api">High-Load API Integration</option>
                      <option value="other">Other Architectural Inquiry</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      ▼
                    </div>
                  </div>
                </div>
                
                <div className="pt-8">
                  <Button variant="primary" className="w-full py-6 text-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)]">
                    Transmit Request Payload
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>

          {/* Graphic / Info Side */}
          <div className="w-full relative">
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="max-w-md">
              <h3 className="text-[10px] font-sans font-black tracking-[0.4em] text-gray-400 uppercase mb-8">Next Steps</h3>
              <h1 className="text-6xl md:text-8xl font-display tracking-tighter mb-12 text-black uppercase leading-[0.8] italic">
                 Let's <br/><span className="text-gray-300">Architect.</span>
              </h1>
              
              <div className="space-y-12">
                <div className="flex gap-8 items-start group">
                  <div className="w-16 h-16 rounded-4xl bg-black border border-black flex items-center justify-center text-sapforce-accent shrink-0 shadow-xl group-hover:scale-110 transition-transform">
                    <CalendarDays size={28} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-display text-black mb-3 tracking-tighter uppercase leading-none italic">Direct Integration</h4>
                    <p className="text-gray-500 font-sans font-medium leading-relaxed text-lg">Direct tunnel to our quantitative engineers. Anticipate an architecture blueprint response within 2 hours.</p>
                  </div>
                </div>

                <div className="w-full h-px bg-black/5"></div>

                <div className="flex gap-8 items-start group">
                  <div className="w-16 h-16 rounded-3xl glass-card border-black/5 flex items-center justify-center text-black shrink-0 shadow-lg group-hover:bg-sapforce-accent transition-colors">
                    <ShieldCheck size={28} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-display text-black mb-3 tracking-tighter uppercase leading-none italic">Client Sector</h4>
                    <p className="text-gray-500 font-sans font-medium leading-relaxed mb-6 text-lg">SSO Authentication gateway for isolated proprietary models and dashboard analytics.</p>
                    <button className="flex items-center gap-3 text-[10px] font-sans font-black uppercase tracking-widest text-black hover:tracking-[0.2em] transition-all group">
                       Authenticate via SSO <ArrowRight size={16} className="text-sapforce-accent group-hover:translate-x-2 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
              
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
};
