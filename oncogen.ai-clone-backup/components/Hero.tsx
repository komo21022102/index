import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/hero-banner.png")',
        }}
      >

      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center w-full mt-20">



        <h1
          className="font-bold text-white mb-6 animate-fade-in-up"
          style={{
            animationDelay: '0.3s',
            fontFamily: 'North, sans-serif',
            fontSize: '52px',
            lineHeight: '100px',
            textShadow: '0 0 20px rgba(54, 94, 130, 0.6), 0 0 40px rgba(54, 94, 130, 0.4), 0 0 60px rgba(54, 94, 130, 0.2)'
          }}
        >
          Empowering Precision Oncology<br />
          Through Agentic AI
        </h1>

        <div className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <a
            href="#contact"
            className="inline-block group transition-all duration-300 hover:scale-110 shine-effect rounded-[15px]"
          >
            <img
              src="/contact-btn.png"
              alt="Contact Us"
              className="w-[228px] h-auto transition-all duration-300 group-hover:brightness-110"
            />
          </a>
        </div>
      </div>

      {/* Slider Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
        <div className="w-8 h-1.5 bg-brand-cyan rounded-full cursor-pointer" />
        <div className="w-8 h-1.5 bg-white/30 rounded-full cursor-pointer hover:bg-white/50 transition" />
        <div className="w-8 h-1.5 bg-white/30 rounded-full cursor-pointer hover:bg-white/50 transition" />
      </div>
    </section>
  );
};
