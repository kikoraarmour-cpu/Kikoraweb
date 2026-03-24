import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Products from '../components/Products';
import WhyChooseUs from '../components/WhyChooseUs';
import Industries from '../components/Industries';
import KeyFeatures from '../components/KeyFeatures';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <About />
      <Products />
      <WhyChooseUs />
      <Industries />
      <KeyFeatures />
      <Testimonials />
      <CTASection />
      <ContactSection />
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default LandingPage;
