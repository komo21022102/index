import React from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { PRESS_ITEMS } from '../constants';

export const PressCenter: React.FC = () => {
  return (
    <section id="press" className="py-24 bg-gradient-to-b from-cyan-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-center gap-2 text-brand-cyan mb-16">
            <span className="text-2xl font-light">&gt;</span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark tracking-tight uppercase">
              Press <span className="text-cyan-400">Center</span>
            </h2>
        </div>

        <div className="flex justify-end gap-2 mb-6">
           <button className="p-2 border border-gray-300 rounded hover:bg-gray-100 transition"><ChevronLeft size={20} className="text-gray-600"/></button>
           <button className="p-2 border border-gray-300 rounded hover:bg-gray-100 transition"><ChevronRight size={20} className="text-gray-600"/></button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRESS_ITEMS.map((item) => (
            <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group flex flex-col h-full">
              <div className="h-48 overflow-hidden relative">
                 <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                 <div className="absolute top-4 left-4 bg-brand-cyan text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                   NEWS
                 </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-brand-dark mb-3 line-clamp-2 min-h-[3.5rem]">{item.title}</h3>
                <p className="text-gray-500 text-sm mb-6 flex-1 line-clamp-4">{item.summary}</p>
                <div className="flex justify-between items-center mt-auto border-t border-gray-100 pt-4">
                  <span className="text-xs text-gray-400">{item.date}</span>
                  <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-brand-cyan hover:text-white transition-colors">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
