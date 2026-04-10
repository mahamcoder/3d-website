import React from 'react';
import { motion } from 'framer-motion';
import { Navigation } from 'lucide-react';

export const AboutGP = () => {
  return (
    <div className="w-full relative min-h-screen bg-sapforce-bg overflow-hidden">
      {/* Subtle Background Mesh */}
      <div className="absolute top-0 right-0 w-full h-full grid-bg opacity-30 pointer-events-none"></div>
      
      <section className="pt-48 pb-24 relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-5xl">
            <h2 className="text-[10px] font-sans font-black tracking-[0.4em] text-gray-400 uppercase mb-8">Leadership Profile</h2>
            <h1 className="text-6xl md:text-[8rem] font-display tracking-tighter mb-12 text-black uppercase leading-[0.9]">
               The GP <br/><span className="text-transparent bg-clip-text bg-linear-to-r from-black via-gray-700 to-gray-400">Profile.</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-24 relative z-10 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          <div className="lg:col-span-12 relative overflow-hidden mb-12">
             <motion.div 
               initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
               className="glass-card glass-card-hover w-full h-[600px] rounded-[4rem] relative overflow-hidden flex items-center justify-center shadow-2xl group border-black/5"
             >
                <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/5 z-10"></div>
                
                {/* Visual anchor for leadership */}
                <div className="w-[500px] h-[500px] border-[0.5px] border-black/5 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-[spin_60s_linear_infinite]"></div>
                <div className="w-[400px] h-[400px] border border-black/5 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-[spin_40s_linear_infinite_reverse]"></div>
                <div className="w-64 h-64 bg-sapforce-accent rounded-full blur-[120px] opacity-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                
                <div className="absolute bottom-16 left-16 z-20">
                  <h3 className="text-4xl md:text-5xl font-display text-black mb-2 tracking-tighter uppercase leading-none italic">MBA Foundation</h3>
                  <p className="text-gray-500 font-sans font-black text-xs uppercase tracking-[0.3em]">Finance & Business Analytics • Global Scale</p>
                </div>
             </motion.div>
          </div>

          <div className="lg:col-span-12 flex flex-col gap-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <div className="flex items-center gap-6 mb-10">
                  <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center text-sapforce-accent shadow-xl">
                    <Navigation size={28} />
                  </div>
                  <h2 className="text-4xl font-display text-black tracking-tighter uppercase whitespace-nowrap italic">Executive Overview</h2>
                </div>
                <p className="text-2xl text-gray-800 font-sans font-medium leading-relaxed mb-8">
                  Bridging the gap between operational scale and algorithmic innovation. We bring unparalleled expertise in scaling global operations across multi-industry environments.
                </p>
                <div className="w-24 h-1 bg-sapforce-accent mb-8"></div>
                <p className="text-lg text-gray-500 font-medium leading-relaxed">
                  The future of finance goes beyond simple mathematics; it requires the vision to architect algorithms that execute complex strategies autonomously and at scale.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: 0.2, duration: 0.6 }}
                className="glass-card glass-card-hover p-16 rounded-[3.5rem] relative overflow-hidden border-black/5"
              >
                <h4 className="text-[10px] font-sans font-black tracking-[0.4em] text-gray-400 uppercase mb-8">The Philosophy</h4>
                <div className="mb-12">
                  <span className="text-5xl font-display text-black uppercase tracking-tighter leading-none italic">
                    "Data-Driven, <br/><span className="text-gray-400">AI-Accelerated."</span>
                  </span>
                </div>
                
                <div className="grid grid-cols-1 gap-12 relative z-10">
                  <div className="p-8 bg-black/5 rounded-3xl border border-black/5">
                    <h4 className="text-black font-black mb-4 uppercase tracking-widest text-[10px]">The Vision</h4>
                    <p className="text-gray-600 font-medium leading-relaxed text-sm">
                      Possessing both the rigor to build complex financial models and the vision to write the autonomous algorithms that execute them.
                    </p>
                  </div>
                  <div className="p-8 bg-sapforec-accent/5 rounded-3xl border border-sapfore-accent/20">
                    <h4 className="text-black font-black mb-4 uppercase tracking-widest text-[10px]">The Mandate</h4>
                    <p className="text-gray-600 font-medium leading-relaxed text-sm">
                      24/7 strategic support running from foundational market research to deploying autonomous agents for C-Suite decision-makers.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
