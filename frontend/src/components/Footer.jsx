import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <img
              src="https://customer-assets.emergentagent.com/job_kikora-launch/artifacts/yuv6hmzw_Kikora%20Armour_Orginal%20Color.png"
              alt="Kikora Armour"
              className="h-10 w-auto mb-4"
            />
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Leading provider of industrial safety solutions, committed to protecting lives and building safer workplaces across India.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-2 rounded-lg hover:bg-[#ff6a00] transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-2 rounded-lg hover:bg-[#ff6a00] transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-2 rounded-lg hover:bg-[#ff6a00] transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-2 rounded-lg hover:bg-[#ff6a00] transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-[#ff6a00] transition-colors text-sm"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('products')}
                  className="text-gray-400 hover:text-[#ff6a00] transition-colors text-sm"
                >
                  Our Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('industries')}
                  className="text-gray-400 hover:text-[#ff6a00] transition-colors text-sm"
                >
                  Industries
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-400 hover:text-[#ff6a00] transition-colors text-sm"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-bold mb-4">Products</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="hover:text-[#ff6a00] transition-colors cursor-pointer">PPE Equipment</li>
              <li className="hover:text-[#ff6a00] transition-colors cursor-pointer">Industrial Safety</li>
              <li className="hover:text-[#ff6a00] transition-colors cursor-pointer">Fire Safety Systems</li>
              <li className="hover:text-[#ff6a00] transition-colors cursor-pointer">Custom Installations</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="text-[#ff6a00] shrink-0 mt-1" size={18} />
                <a href="tel:+911234567890" className="text-gray-400 hover:text-[#ff6a00] transition-colors text-sm">
                  +91 123 456 7890
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-[#ff6a00] shrink-0 mt-1" size={18} />
                <a href="mailto:info@kikoraarmour.com" className="text-gray-400 hover:text-[#ff6a00] transition-colors text-sm">
                  info@kikoraarmour.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-[#ff6a00] shrink-0 mt-1" size={18} />
                <span className="text-gray-400 text-sm">
                  Industrial Area, Phase 1<br />
                  Mumbai, Maharashtra, India
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>© 2026 Kikora Armour. All rights reserved.</p>
            <div className="flex gap-6">
              <button className="hover:text-[#ff6a00] transition-colors">Privacy Policy</button>
              <button className="hover:text-[#ff6a00] transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
