import React from 'react';
import { TEAM } from '../../constants';
import { Target, Eye, Shield, Award } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="bg-white py-16 border-b border-gray-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl font-serif font-bold text-ca-blue mb-4">About Our Firm</h1>
                <div className="w-24 h-1.5 bg-gradient-to-r from-ca-orange via-white to-ca-green mb-6"></div>
                <p className="text-xl text-gray-600 leading-relaxed">
                    L M Sundesha And Associates is a premier Chartered Accountant firm established with a vision to provide world-class financial services with an Indian ethos.
                </p>
                <p className="mt-4 text-gray-500 leading-relaxed">
                    With decades of experience, our team brings deep expertise in taxation, audit, and financial advisory. We pride ourselves on our client-centric approach and unwavering commitment to integrity.
                </p>
              </div>
              <div className="relative h-64 lg:h-80 rounded-2xl overflow-hidden shadow-xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
                    alt="Team Collaboration" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-ca-blue mix-blend-multiply opacity-20"></div>
              </div>
           </div>
        </div>
      </div>

      {/* Vision & Mission */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-ca-blue">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-blue-100 rounded-full mr-4">
                  <Target className="h-6 w-6 text-ca-blue" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Our Mission</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To provide comprehensive and reliable financial services that empower our clients to achieve their business goals while ensuring strict adherence to regulatory compliances and ethical standards.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-ca-green">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-green-100 rounded-full mr-4">
                  <Eye className="h-6 w-6 text-ca-green" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Our Vision</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To be recognized as a leading CA firm in India, known for our integrity, professional excellence, and contribution to the nation's economic growth through value-driven services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-ca-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="mx-auto w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-ca-orange" />
              </div>
              <h3 className="text-xl font-bold mb-3">Integrity</h3>
              <p className="text-blue-100">Upholding the highest standards of honesty and strong moral principles in all our actions.</p>
            </div>
            <div className="p-6">
              <div className="mx-auto w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Excellence</h3>
              <p className="text-blue-100">Delivering superior quality in every engagement through continuous learning and improvement.</p>
            </div>
            <div className="p-6">
              <div className="mx-auto w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
                <Target className="h-8 w-8 text-ca-green" />
              </div>
              <h3 className="text-xl font-bold mb-3">Client Focus</h3>
              <p className="text-blue-100">Putting our clients' interests first and building long-lasting partnerships based on trust.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-ca-blue mb-4">Meet Our Partners</h2>
            <div className="w-16 h-1 bg-ca-orange mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {TEAM.map((member, index) => (
              <div key={index} className="group text-center">
                <div className="relative inline-block mb-6 overflow-hidden rounded-full border-4 border-gray-100 w-48 h-48 shadow-lg">
                   <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-ca-blue font-medium mb-2">{member.role}</p>
                <p className="text-sm text-gray-500 bg-gray-100 inline-block px-3 py-1 rounded-full">{member.qualification}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};