import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    position: 'EHS Manager',
    company: 'ABC Manufacturing Ltd.',
    rating: 5,
    text: 'Kikora Armour has been instrumental in transforming our workplace safety standards. Their comprehensive approach and quality products have significantly reduced incidents at our facility.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
  },
  {
    name: 'Priya Sharma',
    position: 'Procurement Head',
    company: 'XYZ Engineering Pvt. Ltd.',
    rating: 5,
    text: 'Excellent service and product quality. The team understands our industry requirements and always delivers on time. Their customized safety solutions have been perfect for our needs.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
  },
  {
    name: 'Amit Patel',
    position: 'Operations Director',
    company: 'Industrial Solutions Inc.',
    rating: 5,
    text: 'Professional, reliable, and committed to safety. Kikora Armour provides not just products but complete safety solutions. Their training programs have been invaluable for our workforce.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit',
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block mb-4">
            <span className="text-[#ff6a00] font-semibold text-sm uppercase tracking-wider">
              Testimonials
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600">
            Trusted by industry leaders across India
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="bg-[#ff6a00]/10 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                <Quote className="text-[#ff6a00]" size={24} />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="text-[#ff6a00] fill-[#ff6a00]"
                    size={18}
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-600 leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full bg-gray-200"
                />
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.position}</div>
                  <div className="text-sm text-[#ff6a00]">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
