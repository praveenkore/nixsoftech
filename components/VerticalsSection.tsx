import React from 'react';
import { Landmark, Signal, ShoppingCart, Factory } from 'lucide-react';

export const VerticalsSection: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-corporate-900 mb-4">Industry Verticals We Serve</h2>
          <div className="h-1 w-20 bg-neon-orange mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <VerticalCard 
            icon={<Landmark className="w-8 h-8" />}
            title="BFSI"
            subtitle="Banking & Insurance"
            items={[
              "High-availability infrastructure",
              "Database reliability engineering",
              "Security hardening & continuous compliance",
              "DevOps for mission-critical systems"
            ]}
          />
          <VerticalCard 
            icon={<Signal className="w-8 h-8" />}
            title="Telecom & Media"
            subtitle="Connectivity"
            items={[
              "Distributed system automation",
              "High-volume monitoring platforms",
              "API gateways & messaging",
              "Event-driven architectures"
            ]}
          />
          <VerticalCard 
            icon={<ShoppingCart className="w-8 h-8" />}
            title="Retail"
            subtitle="E-Commerce"
            items={[
              "Store infrastructure automation",
              "POS & ERP integration",
              "Distributed deployments (1000+ nodes)",
              "Performance tuning"
            ]}
          />
          <VerticalCard 
            icon={<Factory className="w-8 h-8" />}
            title="Manufacturing"
            subtitle="Enterprises"
            items={[
              "Hybrid cloud enablement",
              "Identity & access automation",
              "Centralized monitoring",
              "Incident response workflows"
            ]}
          />
        </div>
      </div>
    </section>
  );
};

interface VerticalCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  items: string[];
}

const VerticalCard: React.FC<VerticalCardProps> = ({ icon, title, subtitle, items }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-corporate-blue hover:-translate-y-2 transition-transform duration-300">
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 bg-blue-50 text-corporate-blue rounded-lg">
          {icon}
        </div>
        <div>
          <h3 className="font-bold text-lg text-slate-800">{title}</h3>
          <span className="text-xs text-slate-500 uppercase tracking-wide">{subtitle}</span>
        </div>
      </div>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start text-sm text-slate-600">
            <span className="mr-2 text-neon-orange mt-1">•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};