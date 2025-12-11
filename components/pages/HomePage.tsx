import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2, Award, Users, Globe, Quote } from 'lucide-react';
import { Page } from '../../types';
import { SERVICES, TESTIMONIALS } from '../../constants';
import { TestimonialSkeleton } from '../ui/Loading';

interface HomePageProps {
  setPage: (page: Page) => void;
  onServiceClick: (id: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ setPage, onServiceClick }) => {
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTestimonialsLoading(false);
    }, 1200); // Simulate slightly longer delay for testimonials
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-ca-blue text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=2000" 
            alt="Financial Audit" 
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ca-blue via-ca-blue/90 to-transparent"></div>
        </div>

        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-white opacity-5 z-0"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-ca-orange opacity-10 z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10">
          <div className="md:w-2/3">
            <h1 className="text-4xl md:text-5xl font-serif font-bold leading-tight mb-6 drop-shadow-sm">
              Integrity, Excellence & <br/>
              <span className="text-ca-orange">Trusted Financial Growth</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed max-w-2xl drop-shadow-sm">
              Partnering with you in your journey towards financial stability and success. We provide expert Chartered Accountancy services with a commitment to the nation's development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setPage(Page.CONTACT)}
                className="bg-ca-orange text-white px-8 py-3 rounded-md font-semibold hover:bg-orange-600 transition-colors shadow-lg flex items-center justify-center"
              >
                Book Consultation <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button 
                onClick={() => setPage(Page.SERVICES)}
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white/10 hover:text-white transition-colors flex items-center justify-center"
              >
                Explore Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Intro / Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-ca-blue mb-4">Why Choose Us?</h2>
            <div className="w-24 h-1 bg-ca-green mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We adhere strictly to the professional values of the Institute of Chartered Accountants of India, ensuring transparency and trust in every engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-shadow duration-300">
              <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center text-ca-blue mb-6">
                <Award size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">75+ Years of Trust</h3>
              <p className="text-gray-600 leading-relaxed">
                Building on the legacy of trust associated with the CA profession in India, we bring decades of collective experience.
              </p>
            </div>
            <div className="p-8 rounded-xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-shadow duration-300">
              <div className="bg-orange-100 w-14 h-14 rounded-full flex items-center justify-center text-ca-orange mb-6">
                <Users size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Client-Centric Approach</h3>
              <p className="text-gray-600 leading-relaxed">
                We believe in understanding the unique challenges of our clients and providing tailored solutions that drive growth.
              </p>
            </div>
            <div className="p-8 rounded-xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-shadow duration-300">
              <div className="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center text-ca-green mb-6">
                <Globe size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Nation Building</h3>
              <p className="text-gray-600 leading-relaxed">
                Committed to serving the Indian economy with integrity, contributing to the nation's financial robustness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-ca-blue mb-2">Our Expertise</h2>
              <div className="w-16 h-1 bg-ca-orange"></div>
            </div>
            <button 
              onClick={() => setPage(Page.SERVICES)}
              className="hidden md:flex items-center text-ca-blue font-semibold hover:text-ca-orange transition-colors"
            >
              View All Services <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.slice(0, 3).map((service) => (
              <div 
                key={service.id} 
                className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-ca-blue hover:border-ca-orange transition-all duration-300 group cursor-pointer hover:shadow-lg hover:-translate-y-1"
                onClick={() => onServiceClick(service.id)}
              >
                <div className="flex justify-between items-start mb-4">
                  <service.icon className="h-8 w-8 text-ca-blue group-hover:text-ca-orange transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-ca-blue transition-colors">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); onServiceClick(service.id); }} 
                  className="text-sm font-semibold text-ca-blue flex items-center group-hover:text-ca-orange transition-colors"
                >
                  Learn more <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <button 
              onClick={() => setPage(Page.SERVICES)}
              className="inline-flex items-center text-ca-blue font-semibold hover:text-ca-orange transition-colors"
            >
              View All Services <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-ca-blue mb-4">What Our Clients Say</h2>
            <div className="w-24 h-1 bg-ca-green mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsLoading
              ? Array.from({ length: 3 }).map((_, index) => (
                  <TestimonialSkeleton key={index} />
                ))
              : TESTIMONIALS.map((testimonial, index) => (
                  <div key={index} className="bg-slate-50 p-8 rounded-xl border border-slate-100 relative h-full">
                    <Quote className="h-10 w-10 text-ca-orange opacity-20 absolute top-6 left-6" />
                    <p className="text-gray-600 italic mb-6 relative z-10 pt-6">"{testimonial.text}"</p>
                    <div>
                      <p className="font-bold text-ca-blue">{testimonial.author}</p>
                      <p className="text-sm text-gray-500">{testimonial.company}</p>
                    </div>
                  </div>
                ))
            }
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-ca-blue relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-900 opacity-20"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">Ready to streamline your finances?</h2>
          <p className="text-blue-100 text-lg mb-8">
            Schedule a consultation with our experts today and experience professional excellence.
          </p>
          <button 
            onClick={() => setPage(Page.CONTACT)}
            className="bg-white text-ca-blue px-8 py-3 rounded-md font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            Contact Us Now
          </button>
        </div>
      </section>
    </div>
  );
};