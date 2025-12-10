import React from 'react';
import { Server, Database, Lock, Cloud, Brain } from 'lucide-react';

export const TechStackSection: React.FC = () => {
  return (
    <section className="py-20 bg-corporate-900 text-white relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute top-10 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-96 h-96 bg-neon-green rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
                <h2 className="text-3xl font-bold mb-2">Technology & Open-Source Stack</h2>
                <p className="text-slate-400">Our toolkit for building modern, resilient infrastructure.</p>
            </div>
            <div className="hidden md:block h-1 w-32 bg-neon-green"></div>
        </div>

        <div className="space-y-8">
          <TechRow 
            icon={<Server className="w-6 h-6" />}
            category="DevOps & Automation"
            techs={["Docker", "Kubernetes", "OpenShift", "Ansible", "Terraform", "Jenkins", "GitHub Actions", "Prometheus", "Grafana", "Loki"]}
            color="border-neon-orange"
          />
          <TechRow 
            icon={<Database className="w-6 h-6" />}
            category="Databases & Storage"
            techs={["PostgreSQL", "MySQL", "MariaDB", "MongoDB", "Redis", "Cassandra", "MinIO", "ElasticSearch"]}
            color="border-neon-green"
          />
          <TechRow 
            icon={<Lock className="w-6 h-6" />}
            category="Security & Compliance"
            techs={["CIS Benchmarks", "DISA-STIG", "Vulnerability Scanning", "ArcSight", "Elastic SIEM", "Zero-trust IAM", "Nixsoft VulnGuard™"]}
            color="border-blue-400"
          />
           <TechRow 
            icon={<Cloud className="w-6 h-6" />}
            category="Cloud & Infrastructure"
            techs={["AWS", "GCP", "Azure", "VMware", "Proxmox", "Linux (RHEL, Ubuntu)", "Failover Architecture"]}
            color="border-purple-400"
          />
           <TechRow 
            icon={<Brain className="w-6 h-6" />}
            category="AI & Intelligence Layer"
            techs={["Anomaly Detection", "Risk Scoring", "Auto-Remediation", "Nixsoft AI Agent", "Predictive Monitoring"]}
            color="border-pink-400"
          />
        </div>
      </div>
    </section>
  );
};

const TechRow: React.FC<{ icon: React.ReactNode; category: string; techs: string[]; color: string }> = ({ icon, category, techs, color }) => (
  <div className={`bg-slate-800/50 backdrop-blur-sm border-l-4 ${color} p-6 rounded-r-lg hover:bg-slate-800 transition-colors`}>
    <div className="flex flex-col md:flex-row md:items-center gap-6">
      <div className="flex items-center gap-3 md:w-1/4 min-w-[250px]">
        <div className="p-2 bg-white/10 rounded-lg text-white">
            {icon}
        </div>
        <h3 className="font-semibold text-lg">{category}</h3>
      </div>
      <div className="flex-1 flex flex-wrap gap-2">
        {techs.map((tech, i) => (
          <span key={i} className="px-3 py-1 bg-slate-700 text-slate-200 text-sm rounded-full border border-slate-600 hover:border-white transition-colors cursor-default">
            {tech}
          </span>
        ))}
      </div>
    </div>
  </div>
);