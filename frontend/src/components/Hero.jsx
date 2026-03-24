import React from 'react';
import { Shield, CheckCircle } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1516216628859-9bccecab13ca?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwzfHxpbmR1c3RyaWFsJTIwc2FmZXR5fGVufDB8fHx8MTc3NDM3NTIyMXww&ixlib=rb-4.1.0&q=85"
          alt="Industrial Safety"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/80 to-gray-900/70"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 py-32">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Engineered Safety.
            <br />
            <span className="text-[#ff6a00]">Built to Protect.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl">
            End-to-end industrial safety solutions for modern engineering environments.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-[#ff6a00] text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-[#e55d00] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Get a Quote
            </button>
            <button
              onClick={() => scrollToSection('products')}
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-white/20 transition-all border border-white/30"
            >
              Explore Products
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 text-white/90">
              <CheckCircle className="text-[#ff6a00]" size={20} />
              <span className="text-sm font-medium">Trusted by Industry Leaders</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <Shield className="text-[#ff6a00]" size={20} />
              <span className="text-sm font-medium">Certified Safety Standards</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
