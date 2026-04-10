import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className=" text-white pt-32 pb-16">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="items-center gap-3 group mb-10 inline-flex">
              <div className="w-10 h-10 rounded-xl bg-sapforce-accent flex items-center justify-center transform group-hover:-rotate-12 transition-transform duration-500">
                <span className="text-black font-black text-2xl leading-none italic">S</span>
              </div>
              <span className="text-2xl font-display tracking-tighter uppercase italic">
                SAPFORCE
              </span>
            </Link>
            <p className="text-gray-400 font-sans max-w-sm mb-12 leading-relaxed">
              Institutional-grade multi-industry financial analysis and Agentic AI product innovation for global capital markets.
            </p>
            <div className="flex items-center gap-3">
              <SocialLink label="TW" />
              <SocialLink label="LI" />
              <SocialLink label="GH" />
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-sans font-black uppercase tracking-[0.3em] text-gray-500 mb-8">Platform</h4>
            <ul className="flex flex-col gap-4">
              <FooterLink to="/analytics">Analytics Desk</FooterLink>
              <FooterLink to="/ai-lab">AI Lab</FooterLink>
              <FooterLink to="/alpha">Proprietary Alpha</FooterLink>
              <FooterLink to="/research">Research & Insights</FooterLink>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-8">Company</h4>
            <ul className="flex flex-col gap-4">
              <FooterLink to="/about">About GP</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
              <FooterLink to="/privacy">Privacy Policy</FooterLink>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-gray-500 text-xs font-bold">
            © {currentYear} Sapforce AI. All rights reserved. 
          </p>
          <div className="flex gap-8">
            <span className="text-xs font-black uppercase tracking-[0.2em] flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-sapforce-accent animate-pulse"></span>
              Virtual Engine Online
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink = ({ label }) => (
  <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-xs font-black hover:bg-sapforce-accent hover:text-black hover:border-sapforce-accent transition-all duration-300">
    {label}
  </a>
);

const FooterLink = ({ to, children }) => (
  <li>
    <Link to={to} className="text-gray-400 hover:text-sapforce-accent font-bold text-sm transition-colors flex items-center gap-2 group">
      {children}
    </Link>
  </li>
);
