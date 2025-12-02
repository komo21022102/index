import React from 'react';

const IMAGES = [
  '/mission-1.png',
  '/mission-2.png',
  '/mission-3.png',
  '/mission-4.png'
];

export const Mission: React.FC = () => {
  return (
    <section id="mission" className="py-24 bg-white relative">
      {/* Text Content - Centered with padding */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 text-brand-cyan mb-4">
            <span className="text-2xl font-light">&gt;</span>
            <h2
              className="text-3xl md:text-4xl font-bold text-brand-dark tracking-tight uppercase"
              style={{ fontFamily: 'North, sans-serif' }}
            >
              Pioneering Intelligent Care
            </h2>
          </div>
          <h3
            className="text-2xl md:text-3xl font-bold text-cyan-400 mb-10 uppercase tracking-widest opacity-80"
            style={{ fontFamily: 'North, sans-serif' }}
          >
            Is Our Mission
          </h3>

          <p className="max-w-4xl mx-auto text-gray-600 leading-relaxed font-medium text-sm md:text-base">
            Oncogen.AI Inc. Is An AI-Driven Startup Dedicated To Transforming The Cancer Patient Journey.
            Our Platform Leverages Next-Generation Agentic AI Systems And Advanced
            Context Engineering To Power Precision Oncology. By Seamlessly Integrating
            Clinical And Genomic Insights, We Empower Smarter Decision-Making And Aim
            To Become The Trusted AI Partner For Cancer Professionals And Patients Worldwide.
          </p>
        </div>
      </div>

      {/* Light Effect - Behind carousel, breaking out */}
      <div className="absolute bottom-0 right-0 pointer-events-none overflow-visible" style={{ zIndex: 0 }}>
        <img
          src="/light-effect.png"
          alt="Light Effect"
          className="w-auto h-auto opacity-50"
          style={{ maxWidth: '900px', maxHeight: '900px' }}
        />
      </div>

      {/* Infinite Carousel with Staggered Images */}
      <div className="relative mt-12 w-full py-8" style={{ zIndex: 10 }}>
        <style>{`
          @keyframes scroll-staggered {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          .carousel-staggered {
            animation: scroll-staggered 30s linear infinite;
          }
        `}</style>

        <div className="carousel-staggered flex gap-6 px-6">
          {/* 原始圖片組 - 上下錯開 */}
          {IMAGES.map((src, index) => (
            <div
              key={`original-${index}`}
              className="flex-shrink-0 rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2"
              style={{
                width: '399px',
                height: '228px',
                transform: index % 2 === 0 ? 'translateY(-20px)' : 'translateY(20px)'
              }}
            >
              <img
                src={src}
                alt={`Mission ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {/* 複製圖片組 - 上下錯開 */}
          {IMAGES.map((src, index) => (
            <div
              key={`duplicate-${index}`}
              className="flex-shrink-0 rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2"
              style={{
                width: '399px',
                height: '228px',
                transform: index % 2 === 0 ? 'translateY(-20px)' : 'translateY(20px)'
              }}
            >
              <img
                src={src}
                alt={`Mission ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
