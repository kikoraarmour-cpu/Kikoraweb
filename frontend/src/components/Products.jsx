import React from 'react';
import { HardHat, Shield, Flame, AlertTriangle, Wrench, ArrowRight } from 'lucide-react';

const productCategories = [
  {
    icon: HardHat,
    title: 'Personal Protective Equipment (PPE)',
    description: 'Complete range of safety helmets, gloves, boots, goggles, and protective clothing for all industrial applications.',
    image: 'https://images.unsplash.com/photo-1552879890-3a06dd3a06c2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwyfHxpbmR1c3RyaWFsJTIwc2FmZXR5fGVufDB8fHx8MTc3NDM3NTIyMXww&ixlib=rb-4.1.0&q=85',
  },
  {
    icon: Shield,
    title: 'Industrial Safety Equipment',
    description: 'Safety barriers, signage, lockout-tagout systems, and fall protection equipment for comprehensive workplace safety.',
    image: 'https://images.unsplash.com/photo-1662309376159-b95fb193d96b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwxfHxzYWZldHklMjBlcXVpcG1lbnR8ZW58MHx8fHwxNzc0Mzc1MjI2fDA&ixlib=rb-4.1.0&q=85',
  },
  {
    icon: Flame,
    title: 'Fire Safety Systems',
    description: 'Fire extinguishers, detection systems, emergency lighting, and fire-resistant equipment for industrial environments.',
    image: 'https://images.pexels.com/photos/16368419/pexels-photo-16368419.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    icon: AlertTriangle,
    title: 'Workplace Safety Solutions',
    description: 'Emergency response equipment, first aid supplies, and safety training materials for comprehensive workplace protection.',
    image: 'https://images.pexels.com/photos/3544567/pexels-photo-3544567.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    icon: Wrench,
    title: 'Custom Safety Installations',
    description: 'Tailored safety system design and installation services for unique industrial requirements and specifications.',
    image: 'https://images.pexels.com/photos/16368424/pexels-photo-16368424.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
];

const Products = () => {
  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block mb-4">
            <span className="text-[#ff6a00] font-semibold text-sm uppercase tracking-wider">
              Our Solutions
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Safety Products & Services
          </h2>
          <p className="text-lg text-gray-600">
            From personal protective equipment to complete safety system installations, 
            we provide everything you need to protect your workforce
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productCategories.map((product, index) => {
            const IconComponent = product.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                  
                  {/* Icon */}
                  <div className="absolute top-4 left-4 bg-[#ff6a00] p-3 rounded-lg">
                    <IconComponent className="text-white" size={24} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#ff6a00] transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {product.description}
                  </p>
                  <button className="flex items-center gap-2 text-[#ff6a00] font-semibold group-hover:gap-4 transition-all">
                    Learn More
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
