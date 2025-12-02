import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface ProductSectionProps {
  id?: string;
  theme: 'dark' | 'light';
  title: string;
  subtitle: React.ReactNode;
  description: React.ReactNode;
  imageSrc: string;
  layout: 'image-right' | 'image-left';
  gradient?: string;
  backgroundImage?: string;
  textColor?: string;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  id,
  theme,
  title,
  subtitle,
  description,
  imageSrc,
  layout,
  gradient,
  backgroundImage,
  textColor
}) => {
  const isDark = theme === 'dark';
  const baseClasses = `py-20 md:py-32 overflow-hidden relative ${isDark ? 'text-white' : 'text-brand-dark'}`;

  // Background style with parallax support
  const bgStyle: React.CSSProperties = backgroundImage
    ? {}
    : gradient
      ? { background: gradient }
      : { backgroundColor: isDark ? '#1e3a8a' : '#ecfeff' };

  // Parallax effect state
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <section id={id} className={baseClasses} style={bgStyle}>
      {/* Background Image with Parallax Effect */}
      {backgroundImage && (
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            transform: `translateX(${mousePosition.x * -15}px) translateY(${mousePosition.y * -15}px) scale(1.1)`,
            transition: 'transform 0.3s ease-out',
            zIndex: 0,
          }}
        />
      )}

      <div className="max-w-7xl mx-auto px-6 relative" style={{ zIndex: 1 }}>
        <div className={`flex flex-col md:flex-row items-center gap-12 lg:gap-24 ${layout === 'image-left' ? 'md:flex-row-reverse' : ''}`}>

          {/* Text Content */}
          <div className="flex-1 space-y-6 z-10">
            <span
              className="text-xl md:text-2xl font-medium opacity-80"
              style={{ fontFamily: 'North, sans-serif' }}
            >
              {title}
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold leading-tight"
              style={{ fontFamily: 'North, sans-serif', lineHeight: '1.5' }}
            >
              {subtitle}
            </h2>
            <div className={`w-20 h-1 ${isDark ? 'bg-cyan-400' : 'bg-cyan-600'} rounded-full my-6`} />
            <div
              className={`text-sm md:text-base leading-relaxed space-y-2 font-medium opacity-90 ${textColor}`}
              style={{ fontFamily: 'Lexend Deca, sans-serif' }}
            >
              {description}
            </div>

            {/* Button as Image with Shine Effect */}
            <a
              href="#"
              className="inline-block mt-8 transition-all duration-300 hover:scale-110 shine-effect rounded-full overflow-hidden"
              style={{ width: '228px' }}
            >
              <img
                src="/btn-more.png"
                alt="More"
                className="w-full h-auto"
              />
            </a>
          </div>

          {/* Image/Mockup with Parallax Effect */}
          <div
            className="flex-1 relative group"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="relative z-10 transition-all duration-300 ease-out"
              style={{
                transform: `perspective(1000px) rotateX(${mousePosition.y * -5}deg) rotateY(${mousePosition.x * 5}deg) translateX(${mousePosition.x * 20}px) translateY(${mousePosition.y * 20}px)`
              }}
            >
              {/* Background glow layers - slower movement */}
              <div
                className="absolute inset-0 bg-cyan-500 blur-[100px] opacity-20 group-hover:opacity-30 rounded-full transition-opacity duration-500"
                style={{
                  transform: `translateX(${mousePosition.x * 10}px) translateY(${mousePosition.y * 10}px)`
                }}
              />
              <div
                className="absolute inset-0 bg-blue-500 blur-[60px] opacity-10 group-hover:opacity-20 rounded-full transition-opacity duration-500 animate-pulse"
                style={{
                  transform: `translateX(${mousePosition.x * 5}px) translateY(${mousePosition.y * 5}px)`
                }}
              />
              {/* Phones image - faster movement */}
              <img
                src={imageSrc}
                alt={title}
                className="relative z-10 w-full max-w-[500px] mx-auto drop-shadow-2xl transition-all duration-300"
                style={{ filter: isDark ? 'brightness(1.05) contrast(1.1)' : 'none' }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
