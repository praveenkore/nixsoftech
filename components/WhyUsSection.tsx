import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const WhyUsSection: React.FC = () => {
  const benefits = [
    {
      title: "Open Source First",
      desc: "Cost-Optimized Solutions saving 30–40% on licensing and operational costs."
    },
    {
      title: "Large-Scale Expertise",
      desc: "Proven track record in managing 500+ node environments and multi-location infrastructure."
    },
    {
      title: "Deep Security DNA",
      desc: "Security isn't an afterthought. It's embedded in every layer of our DevOps implementation."
    },
    {
      title: "Fast Execution",
      desc: "Agile methodologies ensuring enterprise reliability with rapid delivery timelines."
    },
    {
      title: "AI-Assisted Operations",
      desc: "Advanced monitoring, automation & remediation using modern AI agents."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
                <h2 className="text-4xl font-extrabold text-corporate-900 leading-tight mb-6">
                    Why Partner With <span className="text-corporate-blue">Nixsoft?</span>
                </h2>
                <p className="text-slate-600 mb-8">
                    We don't just maintain systems; we evolve them. Our open-source philosophy combined with enterprise-grade discipline creates unmatched value.
                </p>
                <div className="p-6 bg-corporate-900 text-white rounded-2xl">
                    <p className="text-3xl font-bold text-neon-green mb-2">99.99%</p>
                    <p className="text-sm opacity-80">Uptime Reliability Achieved for Core Clients</p>
                </div>
            </div>

            <div className="lg:w-2/3 grid gap-6">
                {benefits.map((item, index) => (
                    <div key={index} className="flex gap-4 p-4 hover:bg-slate-50 rounded-lg transition-colors group">
                        <CheckCircle2 className="w-8 h-8 text-neon-orange flex-shrink-0 group-hover:scale-110 transition-transform" />
                        <div>
                            <h3 className="font-bold text-lg text-corporate-900">{item.title}</h3>
                            <p className="text-slate-600">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};