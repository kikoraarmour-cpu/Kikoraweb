import React from 'react';
import { Package, Search, Wrench, Truck, Users, CheckCircle } from 'lucide-react';

const capabilities = [
  {
    icon: Package,
    title: 'Bulk Supply Capability',
    description: 'Large-scale procurement and delivery for enterprise requirements with competitive pricing.',
  },
  {
    icon: Search,
    title: 'On-Site Safety Assessment',
    description: 'Professional evaluation of your workplace to identify hazards and recommend solutions.',
  },
  {
    icon: Wrench,
    title: 'EHS Support Integration',
    description: 'Seamless integration with your Environmental, Health & Safety management systems.',
  },
  {
    icon: CheckCircle,
    title: 'Product Customization',
    description: 'Tailored safety products branded with your company logo and specifications.',
  },
  {
    icon: Users,
    title: 'Training & Awareness',
    description: 'Comprehensive safety training programs and awareness workshops for employees.',
  },
  {
    icon: Truck,
    title: 'Nationwide Distribution',
    description: 'Pan-India delivery network ensuring timely availability at your location.',
  },
];

const KeyFeatures = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block mb-4">
            <span className="text-[#ff6a00] font-semibold text-sm uppercase tracking-wider">
              Our Capabilities
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Safety Services
          </h2>
          <p className="text-lg text-gray-600">
            Beyond products, we offer complete safety management support
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((capability, index) => {
            const IconComponent = capability.icon;
            return (
              <div
                key={index}
                className="group flex items-start gap-4 p-6 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-[#ff6a00]/30"
              >
                <div className="bg-[#ff6a00]/10 p-3 rounded-lg shrink-0 group-hover:bg-[#ff6a00] transition-colors">
                  <IconComponent 
                    className="text-[#ff6a00] group-hover:text-white transition-colors" 
                    size={24} 
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {capability.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {capability.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;
