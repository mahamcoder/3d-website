import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, BarChart, Download, ArrowUpRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Research = () => {
  const reports = [
    {
      title: "Macro Report: AI Sovereignty",
      date: "Oct 2026",
      type: "Executive Summary",
      tags: ["Policy", "Macro"]
    },
    {
      title: "Case Study: Energy Grid Optim",
      date: "Sep 2026",
      type: "Technical Review",
      tags: ["Energy", "Case Study"]
    },
    {
      title: "Agentic Real-Estate Diligence",
      date: "Aug 2026",
      type: "Sector Focus",
      tags: ["Real Estate", "REIT"]
    }
  ];

  return (
    <div className="w-full relative min-h-screen bg-sapforce-primary overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full grid-bg opacity-30 pointer-events-none"></div>

      <section className="pt-48 pb-24 relative z-10 border-b border-black/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-12 text-black text-right lg:text-left">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h2 className="text-[10px] font-sans font-black tracking-[0.4em] text-gray-400 uppercase mb-8">Archive: Intellectual Capital</h2>
              <h1 className="text-6xl md:text-8xl font-display text-black uppercase tracking-tighter leading-none mb-4 italic">
                Research & <br/><span className="text-gray-300">Insights.</span>
              </h1>
            </motion.div>
            <div className="max-w-md text-right">
              <p className="text-2xl text-gray-500 font-sans font-medium leading-relaxed mb-0">
                A repository of deep-sector macro reports, proprietary frameworks, and technical case studies on agentic deployment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Featured Section */}
            <div className="lg:col-span-8">
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group w-full h-full bg-black rounded-[4rem] p-16 text-white relative overflow-hidden flex flex-col justify-end min-h-[500px] shadow-2xl"
              >
                  <div className="absolute top-0 right-0 w-full h-full bg-linear-to-br from-sapforce-accent to-transparent opacity-10 group-hover:opacity-20 transition-opacity"></div>
                  <div className="relative z-10">
                    <div className="px-6 py-2 bg-sapforce-accent text-black text-[10px] font-sans font-black uppercase tracking-[0.3em] inline-flex rounded-full mb-10">Featured Framework</div>
                    <h2 className="text-4xl md:text-6xl font-display tracking-tighter uppercase mb-10 leading-none italic">The Industry <br/>Frameworks Vault.</h2>
                    <p className="text-2xl text-gray-400 font-sans font-medium max-w-xl mb-12 leading-relaxed">Access our foundational protocols for quantitative diligence across 12 distinct global industry sectors.</p>
                    <Button variant="primary" className="py-6 px-12 text-lg">Download Vault (.PDF)</Button>
                  </div>
              </motion.div>
            </div>

            {/* Recent Reports List */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              {reports.map((report, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card glass-card-hover p-10 rounded-[2.5rem] relative overflow-hidden text-black border-black/5"
                >
                  <div className="flex justify-between items-start mb-8">
                    <span className="text-[10px] font-sans font-black uppercase tracking-[0.2em] text-gray-400">{report.date}</span>
                    <div className="w-10 h-10 rounded-full bg-white border border-black/5 flex items-center justify-center text-black group-hover:bg-sapforce-accent transition-colors">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                  <h4 className="text-2xl font-display text-black tracking-tighter uppercase mb-6 leading-tight italic">{report.title}</h4>
                  <div className="flex flex-wrap gap-2">
                    {report.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-sans font-black uppercase tracking-widest px-4 py-1 glass-card rounded-full border-black/5">{tag}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
