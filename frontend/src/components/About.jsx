import React from 'react';
import { Shield, Award, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Safety Professional"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent"></div>
            </div>
            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl">
              <div className="flex items-center gap-3">
                <div className="bg-[#ff6a00]/10 p-3 rounded-lg">
                  <Shield className="text-[#ff6a00]" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">10+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="inline-block mb-4">
              <span className="text-[#ff6a00] font-semibold text-sm uppercase tracking-wider">
                About Kikora Armour
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Leading the Way in Industrial Safety
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Kikora Armour is a trusted provider of comprehensive industrial safety solutions, 
              specializing in Personal Protective Equipment (PPE) and engineering safety systems. 
              We serve manufacturing industries, heavy engineering plants, and construction sectors 
              across India.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our expertise in safety compliance, combined with our commitment to innovation and 
              quality, makes us the preferred partner for organizations seeking to build safer 
              workplaces. We don't just supply equipment—we deliver complete safety ecosystems.
            </p>

            {/* Key Points */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-[#ff6a00]/10 p-3 rounded-lg shrink-0">
                  <Award className="text-[#ff6a00]" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    Reliability & Compliance
                  </h3>
                  <p className="text-gray-600">
                    All products meet international safety standards and regulatory requirements
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-[#ff6a00]/10 p-3 rounded-lg shrink-0">
                  <Users className="text-[#ff6a00]" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    Expert Consultation
                  </h3>
                  <p className="text-gray-600">
                    Dedicated team providing on-site assessments and customized safety solutions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
