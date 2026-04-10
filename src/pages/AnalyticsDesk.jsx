import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Landmark, Building2, Globe2, ArrowUpRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const AnalyticsDesk = () => {
  const services = [
    {
      icon: <Landmark />,
      title: "Commercial Banking & Fintech",
      desc: "Optimizing transactional infrastructure and digital banking frameworks for global scale."
    },
    {
      icon: <Globe2 />,
      title: "Energy & Infrastructure",
      desc: "Deep-sector valuation and logistical modeling for critical energy assets and logistics."
    },
    {
      icon: <Building2 />,
      title: "Private Equity & Real Estate",
      desc: "Asset management and diligence protocols for high-value physical asset portfolios."
    }
  ];

  return (
    <div className="w-full relative min-h-screen bg-sapforce-bg overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full grid-bg opacity-30 pointer-events-none"></div>

      <section className="pt-48 pb-24 relative z-10 border-b border-black/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-12 text-black">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h2 className="text-[10px] font-sans font-black tracking-[0.4em] text-gray-400 uppercase mb-8">Division: Analytics</h2>
              <h1 className="text-6xl md:text-8xl font-display text-black uppercase tracking-tighter leading-none mb-4 italic">
                The Analytics <br/><span className="text-gray-300">Desk.</span>
              </h1>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="max-w-md text-right">
              <p className="text-xl text-gray-500 font-sans font-medium mb-8 leading-tight">
                Quantitative rigor meets institutional sector expertise. We provide the diagnostic framework for high-stakes capital allocation.
              </p>
              <div className="flex justify-end gap-3">
                 <div className="px-5 py-2 glass-card rounded-full text-[10px] font-black text-black tracking-widest">MULTI-INDUSTRY</div>
                 <div className="px-5 py-2 glass-card rounded-full text-[10px] font-black text-black tracking-widest">GLOBALLY SCALEABLE</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card glass-card-hover group p-12 rounded-[3rem] relative overflow-hidden border-black/5"
              >
                <div className="mb-10 w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-black group-hover:bg-sapforce-accent transition-colors duration-500">
                  {React.cloneElement(service.icon, { size: 30 })}
                </div>
                <h3 className="text-2xl font-display text-black tracking-tighter mb-6 leading-tight uppercase italic">{service.title}</h3>
                <p className="text-gray-500 font-sans font-medium leading-relaxed mb-10">{service.desc}</p>
                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-black group-hover:gap-4 transition-all">
                  Request Portfolio <ArrowUpRight size={16} />
                </button>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-32 p-16 bg-black rounded-[4rem] text-white relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-sapforce-accent rounded-full blur-[150px] opacity-10 group-hover:opacity-20 transition-opacity"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
               <div className="max-w-2xl text-center md:text-left text-white">
                  <h2 className="text-4xl md:text-5xl font-display tracking-tighter uppercase mb-6 leading-none italic">Ready for a <br/><span className="text-sapforce-accent">Diagnostic Health Check?</span></h2>
                  <p className="text-gray-400 font-sans font-medium text-lg leading-relaxed mb-0">Our analysts provide a comprehensive risk-mapping framework for your next major investment cycle.</p>
               </div>
               <Button variant="primary" className="py-6 px-12 text-lg shadow-[0_10px_40px_rgba(217,255,67,0.2)]">Schedule Call</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
