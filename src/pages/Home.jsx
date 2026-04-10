import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, TrendingUp, Users } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { HeroScene } from '../components/3d/HeroScene';

export const Home = () => {
  return (
    <div className="w-full overflow-hidden">

      {/* 🚀 FLEXIBLE HERO SECTION (MIN-HEIGHT) */}
      <section className="relative min-h-[calc(100vh-80px)] flex flex-col px-6 md:px-12 pt-11 pb-12">

        {/* MIDDLE ZONE: TEXT & 3D ELEMENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 relative">

          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <div className="flex items-center gap-3 mt-52">
              <div className="h-px w-10 bg-black"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-black mb-3">Global Navigation Architecture</span>
            </div>

            <h1 className="text-xl md:text-3xl xl:text-5xl font-black text-black leading-[0.95] tracking-tighter mb-3">
              Architecting Financial Clarity. Engineering the Future.
            </h1>
            <p className="text-gray-400 mb-3 text-base">Institutional-grade multi-industry financial analysis and Agentic AI product innovation for global capital markets.</p>

            <div className="flex gap-6">
              <Link to="/contact">
                <Button variant="primary" icon={<ArrowRight size={18} />}>Explore Financial Analytics</Button>
              </Link>
              
            </div>
          </motion.div>

          {/* Right: 3D Element Container */}
          <div className="relative h-full w-full  lg:translate-x-[-25%] lg:translate-y-[-20%] lg:scale-110">
            <HeroScene />
          </div>

        </div>

        {/* BOTTOM ZONE: 3 DATA CARDS (As Sketched) */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 pt-5">

          {/* Card 1: Trending */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -5 }}
            className="bg-white/40 backdrop-blur-xl border border-black/3 p-8 rounded-4xl flex items-center gap-6 shadow-sm hover:shadow-xl hover:bg-white/80 transition-all duration-500 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-sapforce-accent flex items-center justify-center shadow-lg shadow-blue-500/10 group-hover:scale-110 transition-transform">
              <TrendingUp size={24} className="text-white" />
            </div>
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 mb-2">Market Cap</p>
              <p className="text-lg font-black text-black tracking-tight leading-none">$4.2B Institutional</p>
            </div>
          </motion.div>

          {/* Card 2: AI Lab Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -5 }}
            className="bg-white/40 backdrop-blur-xl border border-black/3 p-8 rounded-4xl flex items-center gap-6 shadow-sm hover:shadow-xl hover:bg-white/80 transition-all duration-500 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-sapforce-accent flex items-center justify-center shadow-lg shadow-lime-500/10 group-hover:scale-110 transition-transform">
              <BarChart3 size={24} className="text-black" />
            </div>
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 mb-2">AI Performance</p>
              <p className="text-lg font-black text-black tracking-tight leading-none">99.8% Reliability</p>
            </div>
          </motion.div>

          {/* Card 3: Global Community */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ y: -5 }}
            className="bg-white/40 backdrop-blur-xl border border-black/3 p-8 rounded-4xl flex items-center gap-6 shadow-sm hover:shadow-xl hover:bg-white/80 transition-all duration-500 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center shadow-lg shadow-black/10 group-hover:scale-110 transition-transform">
              <Users size={24} className="text-sapforce-accent" />
            </div>
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 mb-2">Community</p>
              <p className="text-lg font-black text-black tracking-tight leading-none">Global Expansion</p>
            </div>
          </motion.div>

        </div>

      </section>

      {/* CORE VALUE PILLARS (Below Fold) */}
      <section className="py-32 bg-sapforce-bg relative z-10 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="max-w-3xl mb-24">
            <h2 className="text-[10px] font-black tracking-[0.4em] text-gray-400 uppercase mb-6 font-sans">Capabilities</h2>
            <h3 className="text-4xl md:text-7xl font-display text-black mb-8 leading-[0.9] tracking-tighter">Precision engineered for global expansion.</h3>
            <p className="text-xl text-gray-500 font-medium font-sans">Solving complex logistical and financial hurdles with sovereign AI and agentic automation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon={<BarChart3 className="text-black" size={24} />}
              title="Financial Analytics"
              desc="Valuation, Diligence, and Asset Management across energy and infrastructure."
              delay={0.1}
            />
            <FeatureCard
              icon={<TrendingUp className="text-black" size={24} />}
              title="Agentic AI"
              desc="Bespoke autonomous LLMs and high-end API infrastructure scaling."
              delay={0.2}
            />
            <FeatureCard
              icon={<Users className="text-black" size={24} />}
              title="Global Community"
              desc="Train unique investment models on your thesis for maximized ROI."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* FOOTPRINT TICKER */}
      <section className="py-16 bg-gray-50/30 border-y border-black/5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-ticker">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-24 px-12">
              <TickerItem market="Wall Street" active />
              <TickerItem market="London" active />
              <TickerItem market="Dubai" active />
              <TickerItem market="Sydney" active />
              <TickerItem market="Singapore" active />
              <TickerItem market="Tokyo" active />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const TickerItem = ({ market, active }) => (
  <div className="flex items-center gap-4">
    <div className={`w-2 h-2 rounded-full ${active ? 'bg-sapforce-accent' : 'bg-gray-200'}`}></div>
    <span className="text-xs font-black tracking-[0.2em] text-gray-400 uppercase">{market}</span>
  </div>
);

const FeatureCard = ({ icon, title, desc, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="glass-card glass-card-hover p-10 rounded-[2.5rem] group relative overflow-hidden"
    >
      <div className="mb-8 w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-sm group-hover:bg-sapforce-accent transition-colors duration-500">
        {icon}
      </div>
      <h3 className="text-2xl font-black text-black mb-4 tracking-tighter uppercase">{title}</h3>
      <p className="text-gray-500 font-medium leading-relaxed mb-10">{desc}</p>

      <div className="pt-4 border-t border-black/5 flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-black group-hover:translate-x-2 transition-all cursor-pointer">
        View Specs <ArrowRight size={14} className="ml-2" />
      </div>
    </motion.div>
  );
};
