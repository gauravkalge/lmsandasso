import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { SERVICES } from '../../constants';
import { Page, ServiceItem } from '../../types';
import { ServiceDetailSkeleton } from '../ui/Loading';

interface ServiceDetailPageProps {
  serviceId: string;
  setPage: (page: Page) => void;
  onServiceClick: (id: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceId, setPage, onServiceClick }) => {
  const [loading, setLoading] = useState(true);
  const [service, setService] = useState<ServiceItem | undefined>(undefined);
  const [openFeatureIndex, setOpenFeatureIndex] = useState<number | null>(null);

  // Scroll to top when serviceId changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  // Simulate data fetching
  useEffect(() => {
    setLoading(true);
    setOpenFeatureIndex(null); // Reset accordion on service change
    const timer = setTimeout(() => {
      const foundService = SERVICES.find(s => s.id === serviceId);
      setService(foundService);
      setLoading(false);
    }, 800); // 800ms delay to simulate API call

    return () => clearTimeout(timer);
  }, [serviceId]);

  const toggleFeature = (index: number) => {
    setOpenFeatureIndex(openFeatureIndex === index ? null : index);
  };

  if (loading) {
    return <ServiceDetailSkeleton />;
  }

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Service Not Found</h2>
          <button 
            onClick={() => setPage(Page.SERVICES)}
            className="text-ca-blue hover:underline flex items-center justify-center"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Services
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-ca-blue text-white py-16 relative overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
             <img 
                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=2000" 
                alt="Finance Background" 
                className="w-full h-full object-cover opacity-10"
             />
             <div className="absolute inset-0 bg-gradient-to-r from-ca-blue/95 to-ca-blue/80"></div>
        </div>

        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-white opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <button 
            onClick={() => setPage(Page.SERVICES)}
            className="text-blue-200 hover:text-white mb-6 flex items-center transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Services
          </button>
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                <service.icon className="h-8 w-8 text-ca-orange" />
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold">{service.title}</h1>
          </div>
          <p className="text-blue-100 text-lg max-w-2xl mt-4 ml-1">
            {service.description}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b border-gray-100 pb-2">Overview</h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              {service.fullDescription}
            </p>

            <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b border-gray-100 pb-2">Key Services</h2>
            <div className="space-y-4">
              {service.features.map((feature, index) => (
                <div key={index} className="border border-slate-200 rounded-lg overflow-hidden transition-all duration-200 hover:border-blue-200">
                  <button 
                    onClick={() => toggleFeature(index)}
                    className={`w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors text-left focus:outline-none ${openFeatureIndex === index ? 'bg-slate-100' : ''}`}
                    aria-expanded={openFeatureIndex === index}
                  >
                    <div className="flex items-center">
                      <CheckCircle2 className={`h-5 w-5 mr-3 flex-shrink-0 transition-colors ${openFeatureIndex === index ? 'text-ca-orange' : 'text-ca-green'}`} />
                      <span className="font-bold text-gray-800 text-lg md:text-base">{feature.title}</span>
                    </div>
                    {openFeatureIndex === index ? (
                      <ChevronUp className="h-5 w-5 text-ca-blue" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    )}
                  </button>
                  {openFeatureIndex === index && (
                    <div className="p-4 bg-white border-t border-slate-200 text-gray-600 animate-fade-in leading-relaxed">
                      {feature.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            {/* CTA Box */}
            <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-ca-orange">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Need assistance with {service.title}?</h3>
              <p className="text-gray-600 mb-6 text-sm">
                Our experts are ready to provide tailored solutions for your specific needs.
              </p>
              <button 
                onClick={() => setPage(Page.CONTACT)}
                className="w-full bg-ca-blue text-white py-3 rounded-md font-bold hover:bg-blue-800 transition-colors flex items-center justify-center"
              >
                Book a Consultation <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>

            {/* Other Services Links */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Other Services</h3>
              <ul className="space-y-3">
                {SERVICES.filter(s => s.id !== service.id).map(s => (
                  <li key={s.id}>
                    <button 
                      onClick={() => onServiceClick(s.id)}
                      className="text-gray-600 hover:text-ca-blue hover:underline text-sm flex items-center text-left"
                    >
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2 flex-shrink-0"></span>
                      {s.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};