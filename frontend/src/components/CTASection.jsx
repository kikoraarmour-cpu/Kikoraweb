import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

const CTASection = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Build a Safer Workplace Today
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Partner with Kikora Armour for comprehensive safety solutions tailored to your industry needs. 
            Let's create a safer tomorrow, together.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-[#ff6a00] text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-[#e55d00] transition-all shadow-lg hover:shadow-xl flex items-center gap-2 group"
            >
              Request Quote
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-white/20 transition-all border border-white/30 flex items-center gap-2"
            >
              <Phone size={20} />
              Contact Us
            </button>
          </div>

          {/* Trust Badge */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-gray-400 text-sm mb-4">Trusted by 500+ Organizations Nationwide</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <div className="text-sm font-semibold">ISO Certified</div>
              <div className="w-1 h-1 bg-white/40 rounded-full"></div>
              <div className="text-sm font-semibold">ANSI Compliant</div>
              <div className="w-1 h-1 bg-white/40 rounded-full"></div>
              <div className="text-sm font-semibold">CE Approved</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
