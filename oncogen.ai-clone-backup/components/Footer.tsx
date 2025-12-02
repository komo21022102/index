import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white py-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">

        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-full border-2 border-brand-dark flex items-center justify-center">
            <div className="w-4 h-4 bg-brand-dark rounded-full" />
          </div>
          <span className="text-2xl font-bold text-brand-dark">oncogen.ai</span>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 mb-12 text-gray-400">
          <a href="#" className="hover:text-brand-cyan transition-all duration-300 hover:scale-125 hover:rotate-6"><Facebook size={20} /></a>
          <a href="#" className="hover:text-brand-cyan transition-all duration-300 hover:scale-125 hover:rotate-6"><Instagram size={20} /></a>
          <a href="#" className="hover:text-brand-cyan transition-all duration-300 hover:scale-125 hover:rotate-6"><Twitter size={20} /></a>
          <a href="#" className="hover:text-brand-cyan transition-all duration-300 hover:scale-125 hover:rotate-6"><Linkedin size={20} /></a>
        </div>

        {/* Links */}
        <div className="text-center text-sm text-brand-dark font-medium space-y-4 md:space-y-0 md:space-x-8 flex flex-col md:flex-row mb-8">
          <span>Copyright © 2026 Oncogen.AI Inc. All rights reserve.</span>
          <div className="space-x-4 text-gray-500">
            <a href="#" className="hover:text-brand-cyan transition-colors duration-300 relative group">
              Privacy Policy
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-cyan group-hover:w-full transition-all duration-300"></span>
            </a>
            <span>|</span>
            <a href="#" className="hover:text-brand-cyan transition-colors duration-300 relative group">
              Terms of use
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-cyan group-hover:w-full transition-all duration-300"></span>
            </a>
            <span>|</span>
            <a href="#" className="hover:text-brand-cyan transition-colors duration-300 relative group">
              Responsible Disclosure
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-cyan group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
        </div>

      </div>

      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 md:right-12 z-30 bg-cyan-100 text-brand-cyan p-3 rounded-full hover:bg-cyan-200 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-110 group"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform duration-300" />
      </button>
    </footer>
  );
};
