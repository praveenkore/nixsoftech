import React from 'react';
import { ShieldCheck, TrendingUp, Cpu, Users } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-corporate-900 mb-6 border-l-4 border-neon-orange pl-4">
              About Nixsoft
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Nixsoft is a Mumbai-based <strong>Open Source, DevOps, and Automation</strong> consulting company. Since 2019, we’ve partnered with BFSI, Telecom, Manufacturing, Retail, and Digital-First companies to modernize infrastructure, automate operations, and improve reliability.
            </p>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Our experts deliver solutions in <strong>Cloud Consulting, IT Staff Augmentation, Security Automation,</strong> and <strong>End-to-End Load Testing</strong>. With an open-source-driven approach, we help businesses scale faster and operate smarter.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 bg-slate-50 rounded-lg border-l-2 border-neon-green">
                <span className="block text-3xl font-bold text-corporate-900">40%</span>
                <span className="text-sm text-slate-500">Reduction in IT Costs</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border-l-2 border-neon-green">
                <span className="block text-3xl font-bold text-corporate-900">24/7</span>
                <span className="text-sm text-slate-500">Database Support</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FeatureCard icon={<ShieldCheck className="text-neon-orange" />} title="Security Hardening" />
            <FeatureCard icon={<TrendingUp className="text-neon-green" />} title="Scalability" />
            <FeatureCard icon={<Cpu className="text-corporate-blue" />} title="Infrastructure Modernization" />
            <FeatureCard icon={<Users className="text-purple-500" />} title="Staff Augmentation" />
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string }> = ({ icon, title }) => (
  <div className="p-6 bg-white border border-slate-100 shadow-xl shadow-slate-200/50 rounded-xl flex flex-col items-center text-center hover:shadow-2xl transition-shadow">
    <div className="mb-4 p-3 bg-slate-50 rounded-full">{icon}</div>
    <h3 className="font-semibold text-slate-800">{title}</h3>
  </div>
);