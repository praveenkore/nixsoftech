import React from 'react';
import { ArrowRight, Terminal } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="relative bg-corporate-900 text-white overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-corporate-blue opacity-20 transform skew-x-12 translate-x-20"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-orange rounded-full filter blur-3xl opacity-10"></div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <nav className="flex justify-between items-center mb-16">
          <div className="flex items-center gap-2">
            <div className="bg-neon-green p-2 rounded">
              <Terminal className="w-6 h-6 text-corporate-900" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Nixsoft</span>
          </div>
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 px-6 py-2 border border-neon-green text-neon-green hover:bg-neon-green hover:text-corporate-900 transition-colors rounded-full font-semibold text-sm">
            Free Consultation <ArrowRight className="w-4 h-4" />
          </a>
        </nav>

        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-1 mb-6 border border-neon-orange text-neon-orange rounded-full text-xs font-bold uppercase tracking-widest">
            DevOps • Automation • Security
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Building Secure, Scalable, & <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-emerald-400">
              Cost-Efficient IT Systems
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Mumbai-based consulting experts reducing IT costs by up to <span className="text-neon-green font-bold">40%</span> while boosting performance, security, and uptime.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#about" className="px-8 py-4 bg-neon-orange hover:bg-orange-600 text-white font-bold rounded-lg shadow-lg shadow-orange-500/30 transition-all transform hover:-translate-y-1">
              Explore Services
            </a>
            <a href="https://nixsoftech.in" target="_blank" rel="noreferrer" className="px-8 py-4 bg-transparent border border-slate-500 hover:border-white text-white font-bold rounded-lg transition-all">
              Visit Website
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative Bottom Border */}
      <div className="h-2 w-full bg-gradient-to-r from-corporate-blue via-neon-green to-neon-orange"></div>
    </header>
  );
};