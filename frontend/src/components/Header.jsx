import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="https://customer-assets.emergentagent.com/job_kikora-launch/artifacts/yuv6hmzw_Kikora%20Armour_Orginal%20Color.png"
              alt="Kikora Armour"
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className={`text-sm font-medium transition-colors hover:text-[#ff6a00] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('products')}
              className={`text-sm font-medium transition-colors hover:text-[#ff6a00] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Products
            </button>
            <button
              onClick={() => scrollToSection('industries')}
              className={`text-sm font-medium transition-colors hover:text-[#ff6a00] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Industries
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={`text-sm font-medium transition-colors hover:text-[#ff6a00] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Contact
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-[#ff6a00] text-white px-6 py-2.5 rounded-md font-medium hover:bg-[#e55d00] transition-colors shadow-lg"
            >
              Get a Quote
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? 'text-gray-900' : 'text-white'} size={24} />
            ) : (
              <Menu className={isScrolled ? 'text-gray-900' : 'text-white'} size={24} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 bg-white rounded-lg shadow-lg">
            <nav className="flex flex-col space-y-4 px-4">
              <button
                onClick={() => scrollToSection('about')}
                className="text-left text-gray-700 font-medium hover:text-[#ff6a00] transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('products')}
                className="text-left text-gray-700 font-medium hover:text-[#ff6a00] transition-colors"
              >
                Products
              </button>
              <button
                onClick={() => scrollToSection('industries')}
                className="text-left text-gray-700 font-medium hover:text-[#ff6a00] transition-colors"
              >
                Industries
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-left text-gray-700 font-medium hover:text-[#ff6a00] transition-colors"
              >
                Contact
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-[#ff6a00] text-white px-6 py-2.5 rounded-md font-medium hover:bg-[#e55d00] transition-colors"
              >
                Get a Quote
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
