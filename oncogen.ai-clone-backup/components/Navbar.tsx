import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const LANGUAGES = [
  { code: 'EN', label: 'EN' },
  { code: 'CH', label: 'CH' },
  { code: 'JP', label: 'JP' }
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageSelect = (langCode: string) => {
    setSelectedLang(langCode);
    setIsLangDropdownOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'glass-nav shadow-md py-4' : 'bg-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center cursor-pointer">
          <img
            src="/logo.png"
            alt="Oncogen.AI"
            className="h-8 md:h-10 w-auto object-contain"
          />
        </div>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative font-medium transition-all duration-300 group"
              style={{
                color: '#365E82',
                fontSize: '16px',
                fontFamily: 'North, sans-serif'
              }}
            >
              <span className="relative hover:opacity-80 transition-opacity">
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{ backgroundColor: '#365E82' }}></span>
              </span>
            </a>
          ))}

          {/* Language Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className="language-button flex items-center justify-center gap-1 px-2 py-2 rounded-lg text-sm font-semibold transition-all duration-300 relative overflow-hidden shine-effect"
              style={{
                width: '80px',
                backgroundColor: isScrolled ? '#f3f4f6' : 'rgba(255, 255, 255, 0.2)',
                color: isScrolled ? '#365E82' : 'white',
                border: `1px solid ${isScrolled ? '#e5e7eb' : 'rgba(255, 255, 255, 0.3)'}`
              }}
            >
              <span className="relative z-10">{selectedLang}</span>
              <ChevronDown
                size={14}
                className={`relative z-10 transition-transform duration-300 ${isLangDropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Dropdown Menu */}
            {isLangDropdownOpen && (
              <div
                className="absolute top-full mt-2 rounded-lg shadow-xl overflow-hidden animate-fade-in-down"
                style={{
                  width: '80px',
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb'
                }}
              >
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageSelect(lang.code)}
                    className="w-full px-0 py-2 text-center text-sm font-medium transition-all duration-200 hover:bg-gray-50"
                    style={{
                      color: selectedLang === lang.code ? '#365E82' : '#6b7280',
                      backgroundColor: selectedLang === lang.code ? '#f3f4f6' : 'transparent'
                    }}
                  >
                    <span>{lang.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-brand-cyan"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} color={isScrolled ? '#0B1C33' : 'white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl py-6 px-6 flex flex-col gap-4 animate-fade-in-down">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-800 font-medium py-2 border-b border-gray-100 hover:text-brand-cyan"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};
