import React from 'react';
import { Target, Award, Clock, Users, Settings, BookOpen } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Industry Expertise',
    description: 'Deep understanding of safety requirements across manufacturing, engineering, and construction sectors.',
  },
  {
    icon: Award,
    title: 'High-Quality Standards',
    description: 'All products certified to international safety standards including ISO, ANSI, and CE certifications.',
  },
  {
    icon: Clock,
    title: 'Fast Delivery & Support',
    description: 'Efficient logistics network ensuring timely delivery with 24/7 customer support for urgent needs.',
  },
  {
    icon: Users,
    title: 'Customized Safety Solutions',
    description: 'Tailored safety programs designed specifically for your workplace environment and requirements.',
  },
  {
    icon: Settings,
    title: 'Compliance with Regulations',
    description: 'Expert guidance on safety regulations and compliance requirements for your industry sector.',
  },
  {
    icon: BookOpen,
    title: 'Training & Awareness',
    description: 'Comprehensive safety training programs and awareness workshops for your workforce.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block mb-4">
            <span className="text-[#ff6a00] font-semibold text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Your Trusted Safety Partner
          </h2>
          <p className="text-lg text-gray-300">
            Combining expertise, quality, and commitment to deliver exceptional 
            safety solutions for your organization
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-sm rounded-xl p-8 hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-[#ff6a00]/50"
              >
                <div className="bg-[#ff6a00]/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#ff6a00] transition-colors">
                  <IconComponent 
                    className="text-[#ff6a00] group-hover:text-white transition-colors" 
                    size={28} 
                  />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#ff6a00] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
