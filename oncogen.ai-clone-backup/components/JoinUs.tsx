import React from 'react';
import { ArrowRight } from 'lucide-react';

export const JoinUs: React.FC = () => {
  return (
    <section className="relative py-32 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://picsum.photos/id/1012/1920/800")',
            backgroundPositionY: '30%' 
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/80 to-blue-600/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-white">
          <div className="max-w-2xl">
             <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl font-light">&gt;</span>
                <h2 className="text-4xl font-bold uppercase tracking-wide">Join Us</h2>
             </div>
             <p className="font-medium leading-relaxed opacity-95 mb-8 md:mb-0">
                We Unite Professional Talents Across Medicine, Data Science, Computer Engineering, 
                And More, Using State-Of-The-Art Technology To Elevate The Standard Of Pathological 
                Diagnosis And Improve The Quality Of Healthcare.
             </p>
          </div>
          
          <button className="bg-white text-brand-cyan hover:bg-cyan-50 px-8 py-3 rounded rounded-br-none font-bold flex items-center gap-2 shadow-lg transition-transform hover:scale-105">
             CONTACT US <ArrowRight size={18} />
          </button>
        </div>
    </section>
  );
};
