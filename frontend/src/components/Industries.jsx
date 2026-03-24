import React from 'react';
import { Factory, Car, Boxes, Building, Warehouse, Hammer } from 'lucide-react';

const industries = [
  {
    icon: Factory,
    title: 'Manufacturing',
    description: 'Comprehensive safety solutions for production facilities and assembly lines.',
    image: 'https://images.unsplash.com/photo-1764114908655-9a26d32750a0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzV8MHwxfHNlYXJjaHwyfHxtYW51ZmFjdHVyaW5nJTIwd29ya2Vyc3xlbnwwfHx8fDE3NzQzNzUyMzJ8MA&ixlib=rb-4.1.0&q=85',
  },
  {
    icon: Car,
    title: 'Automotive',
    description: 'Specialized PPE and safety equipment for automotive manufacturing plants.',
    image: 'https://images.pexels.com/photos/16368419/pexels-photo-16368419.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    icon: Hammer,
    title: 'Heavy Engineering',
    description: 'Industrial-grade safety systems for heavy machinery and equipment operations.',
    image: 'https://images.unsplash.com/photo-1455165814004-1126a7199f9b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHw0fHxpbmR1c3RyaWFsJTIwc2FmZXR5fGVufDB8fHx8MTc3NDM3NTIyMXww&ixlib=rb-4.1.0&q=85',
  },
  {
    icon: Building,
    title: 'Construction',
    description: 'Complete safety solutions for construction sites and infrastructure projects.',
    image: 'https://images.pexels.com/photos/16368424/pexels-photo-16368424.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    icon: Warehouse,
    title: 'Warehousing',
    description: 'Safety equipment and systems for logistics and warehouse operations.',
    image: 'https://images.pexels.com/photos/3544567/pexels-photo-3544567.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    icon: Boxes,
    title: 'Material Handling',
    description: 'Protective equipment for material handling and storage facilities.',
    image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
];

const Industries = () => {
  return (
    <section id="industries" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block mb-4">
            <span className="text-[#ff6a00] font-semibold text-sm uppercase tracking-wider">
              Industries We Serve
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Safety Solutions Across Industries
          </h2>
          <p className="text-lg text-gray-600">
            Trusted by leading organizations across diverse industrial sectors
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => {
            const IconComponent = industry.icon;
            return (
              <div
                key={index}
                className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Background Image */}
                <div className="relative h-80">
                  <img
                    src={industry.image}
                    alt={industry.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-gray-900/30"></div>
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <div className="bg-[#ff6a00] w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {industry.title}
                  </h3>
                  <p className="text-gray-200">
                    {industry.description}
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

export default Industries;
