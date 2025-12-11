import React, { useState, useEffect } from 'react';
import { SERVICES } from '../../constants';
import { Page } from '../../types';
import { ServiceCardSkeleton } from '../ui/Loading';
import { ArrowRight } from 'lucide-react';

interface ServicesPageProps {
  setPage: (page: Page) => void;
  onServiceClick: (id: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ setPage, onServiceClick }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-ca-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-serif font-bold mb-4">Our Services</h1>
          <p className="text-blue-100 text-lg max-w-2xl">
            Comprehensive financial, legal, and advisory solutions tailored to your business needs.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading 
            ? Array.from({ length: 6 }).map((_, index) => (
                <ServiceCardSkeleton key={index} />
              ))
            : SERVICES.map((service) => (
                <div 
                  key={service.id} 
                  className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group border border-transparent hover:border-blue-50"
                  onClick={() => onServiceClick(service.id)}
                >
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors duration-300">
                    <service.icon className="h-6 w-6 text-ca-blue group-hover:text-ca-orange transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-ca-blue transition-colors duration-300">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mt-4">
                    <li className="flex items-center text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-ca-orange rounded-full mr-2 group-hover:bg-ca-blue transition-colors"></div>
                      Expert Consultation
                    </li>
                    <li className="flex items-center text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-ca-green rounded-full mr-2 group-hover:bg-ca-orange transition-colors"></div>
                      Timely Compliance
                    </li>
                  </ul>
                  <div className="mt-6 pt-4 border-t border-gray-100 text-ca-blue font-semibold text-sm group-hover:text-ca-orange transition-colors flex items-center">
                    View Details <ArrowRight className="ml-1 h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              ))
          }
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-200 flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0 md:mr-8">
            <h3 className="text-2xl font-serif font-bold text-ca-blue mb-2">Need a Custom Solution?</h3>
            <p className="text-gray-600">We understand that every business is unique. Let's discuss your specific requirements.</p>
          </div>
          <button 
            onClick={() => setPage(Page.CONTACT)}
            className="px-6 py-3 bg-ca-blue text-white font-medium rounded hover:bg-blue-800 transition-colors whitespace-nowrap"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </div>
  );
};