import React from 'react';
import { MapPin, Globe, Mail, ArrowRight } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="bg-slate-50 py-20 border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-2">
                <div className="p-10 bg-corporate-900 text-white">
                    <h2 className="text-3xl font-bold mb-6">Get a Free Consultation</h2>
                    <p className="text-slate-300 mb-8">
                        Ready to optimize your infrastructure? Connect with our experts today to discuss your specific needs.
                    </p>
                    
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <MapPin className="w-6 h-6 text-neon-orange mt-1" />
                            <p className="text-sm leading-relaxed text-slate-300">
                                804, 8th Floor, IJMIMA Complex, Mindspace,<br/>
                                Behind Infiniti Mall 2, Off Link Road,<br/>
                                Malad (West), Mumbai – 400 064, India
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            <Globe className="w-6 h-6 text-neon-green" />
                            <a href="https://nixsoftech.in" className="text-white hover:text-neon-green transition-colors">
                                https://nixsoftech.in
                            </a>
                        </div>
                         <div className="flex items-center gap-4">
                            <Mail className="w-6 h-6 text-blue-400" />
                            <a href="mailto:contact@nixsoftech.in" className="text-white hover:text-blue-400 transition-colors">
                                Connect Today
                            </a>
                        </div>
                    </div>
                </div>

                <div className="p-10 flex flex-col justify-center bg-slate-50">
                    <h3 className="text-xl font-bold text-corporate-900 mb-4">Send us a message</h3>
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Name</label>
                            <input type="text" className="w-full p-3 border border-slate-300 rounded focus:border-corporate-blue focus:ring-1 focus:ring-corporate-blue outline-none" placeholder="Your Name" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email</label>
                            <input type="email" className="w-full p-3 border border-slate-300 rounded focus:border-corporate-blue focus:ring-1 focus:ring-corporate-blue outline-none" placeholder="your@email.com" />
                        </div>
                         <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Interest</label>
                            <select className="w-full p-3 border border-slate-300 rounded focus:border-corporate-blue focus:ring-1 focus:ring-corporate-blue outline-none">
                                <option>DevOps Consulting</option>
                                <option>Cloud Migration</option>
                                <option>Security Audit</option>
                                <option>Staff Augmentation</option>
                            </select>
                        </div>
                        <button className="w-full py-3 bg-neon-orange hover:bg-orange-600 text-white font-bold rounded shadow-lg transition-colors flex justify-center items-center gap-2">
                            Request Callback <ArrowRight className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};