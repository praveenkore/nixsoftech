import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-corporate-900 text-slate-400 py-8 text-center text-sm border-t border-slate-800">
      <div className="container mx-auto">
        <p>&copy; {new Date().getFullYear()} Nixsoft. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-2">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};