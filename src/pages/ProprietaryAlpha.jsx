import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Target, Activity, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const ProprietaryAlpha = () => {
  return (
    <div className="w-full relative min-h-screen bg-sapforce-primary overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full grid-bg opacity-30 pointer-events-none"></div>

      <section className="pt-48 pb-24 relative z-10 border-b border-black/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-20 text-black">
            <div className="lg:w-1/2">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <h2 className="text-[10px] font-sans font-black tracking-[0.5em] text-gray-400 uppercase mb-8">Engine: Alpha</h2>
                <h1 className="text-6xl md:text-8xl font-display text-black uppercase tracking-tighter leading-none mb-10 italic">
                  Proprietary <br/><span className="text-gray-300">Alpha.</span>
                </h1>
                <p className="text-2xl text-gray-800 font-sans font-medium leading-relaxed mb-10">
                  Custom-trained LLMs and agentic models running exclusively on your unique investment thesis.
                </p>
                <div className="flex gap-4">
                  <Button variant="primary" className="py-6 px-12">Learn More</Button>
                </div>
              </motion.div>
            </div>
            
            <div className="lg:w-1/2 relative flex items-center justify-center">
              {/* Central Hub Visualization */}
              <div className="relative w-full aspect-square max-w-md">
                <div className="absolute inset-0 border-[0.5px] border-black/10 rounded-full animate-[spin_60s_linear_infinite]"></div>
                <div className="absolute inset-10 border border-black/5 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>
                <div className="absolute inset-20 border-2 border-black/5 border-dashed rounded-full animate-[spin_100s_linear_infinite]"></div>
                
                <div className="absolute inset-[30%] bg-sapforce-accent rounded-full blur-[80px] opacity-20 pulse-glow"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white border border-black/5 glass-card rounded-[3.5rem] shadow-2xl flex items-center justify-center z-10">
                   <Zap size={64} className="text-black" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AlphaFlowStep 
              num="01" 
              title="Thesis Intake" 
              desc="Ingesting your specific investment mandates and quantitative parameters." 
            />
            <AlphaFlowStep 
              num="02" 
              title="Model Isolation" 
              desc="Spinning up a secure, siloed environment for your proprietary datasets." 
            />
            <AlphaFlowStep 
              num="03" 
              title="Sovereign Output" 
              desc="Generating exclusive, high-alpha insights that no competitor can access." 
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const AlphaFlowStep = ({ num, title, desc }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="glass-card glass-card-hover p-12 rounded-[3rem] text-black border-black/5"
  >
    <div className="text-[10px] font-sans font-black tracking-widest text-gray-400 mb-8 uppercase">STEP {num} • SAPFORCE CORE</div>
    <div className="w-12 h-12 rounded-2xl bg-sapforce-accent flex items-center justify-center text-black mb-10 shadow-sm">
      <ChevronRight size={24} />
    </div>
    <h3 className="text-3xl font-display text-black uppercase tracking-tighter mb-4 italic">{title}</h3>
    <p className="text-gray-500 font-sans font-medium leading-relaxed text-lg">{desc}</p>
  </motion.div>
);
