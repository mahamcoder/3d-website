import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Network, Search, Terminal } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const AILab = () => {
  const products = [
    {
      icon: <Terminal />,
      title: "Agentic Stock Analysis",
      desc: "Autonomous reasoning agents performing real-time quantitative modeling on thousands of ticker vectors.",
      features: ["Recursive Reasoning", "Vector-Database Recall", "Sentiment Fusion"]
    },
    {
      icon: <Cpu />,
      title: "Agentic AI Automations",
      desc: "Replacing standard workflows with intelligent agents that learn and adapt to multi-industry logistical patterns.",
      features: ["Natural Language Logic", "Autonomous Scheduling", "Self-Correcting API Flows"]
    },
    {
      icon: <Database />,
      title: "High-End API & Infrastructure",
      desc: "Enterprise-grade API architectures designed for high-load quantitative processing and LLM throughput.",
      features: ["Auto-Scaling Nodes", "Ultra-Low Latency", "End-to-End Encryption"]
    },
    {
       icon: <Brain />,
       title: "Bespoke LLM Training",
       desc: "Fine-tune and train isolated models on your proprietary high-value datasets for maximum strategic advantage.",
       features: ["Private Hosting", "Custom Tokenizers", "Fine-Tuning on Client IP"]
    }
  ];

  return (
    <div className="w-full relative min-h-screen bg-sapforce-bg overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full grid-bg opacity-30 pointer-events-none"></div>

      <section className="pt-48 pb-24 relative z-10 border-b border-black/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto text-black">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="mb-10">
               <div className="w-24 h-24 rounded-4xl bg-black flex items-center justify-center text-sapforce-accent shadow-2xl pulse-glow">
                 <Terminal size={36} />
               </div>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-[10px] font-sans font-black tracking-[0.5em] text-gray-400 uppercase mb-8">Innovation Core</motion.h2>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-6xl md:text-8xl font-display text-black uppercase tracking-tighter leading-none mb-10 italic">
              The AI <br/>Laboratory.
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-2xl text-gray-500 font-sans font-medium leading-relaxed mb-0">
               Engineering autonomous agents that don't just process data—they reason through complex financial and logistical mandates.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card glass-card-hover group p-12 rounded-[3.5rem] relative overflow-hidden text-black border-black/5"
              >
                <div className="relative z-10">
                  <div className="mb-10 w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-black group-hover:bg-sapforce-accent transition-colors duration-500">
                    {React.cloneElement(product.icon, { size: 28 })}
                  </div>
                  <h3 className="text-3xl font-display text-black tracking-tighter mb-6 uppercase leading-none italic">{product.title}</h3>
                  <p className="text-gray-500 font-sans font-medium leading-relaxed mb-10 text-lg">{product.desc}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {product.features.map((feature, fIdx) => (
                      <span key={fIdx} className="px-4 py-2 glass-card rounded-full text-[10px] font-sans font-black text-black uppercase tracking-widest border-black/5">{feature}</span>
                    ))}
                  </div>
                </div>
                {/* Abstract tech pattern placeholder */}
                <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-sapforce-accent rounded-full blur-[120px] opacity-0 group-hover:opacity-10 transition-opacity"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
