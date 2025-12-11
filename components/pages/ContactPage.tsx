import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { ADDRESS, EMAIL, PHONE } from '../../constants';

export const ContactPage: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-ca-blue mb-4">Get In Touch</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Whether you have a question about our services or need expert financial advice, our team is ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Contact Information & Map Placeholder */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-blue-50 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-ca-blue" />
                  </div>
                  <div className="ml-4">
                    <p className="font-medium text-gray-900">Our Office</p>
                    <p className="text-gray-600 mt-1">{ADDRESS}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-orange-50 p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-ca-orange" />
                  </div>
                  <div className="ml-4">
                    <p className="font-medium text-gray-900">Phone</p>
                    <p className="text-gray-600 mt-1">{PHONE}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-green-50 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-ca-green" />
                  </div>
                  <div className="ml-4">
                    <p className="font-medium text-gray-900">Email</p>
                    <p className="text-gray-600 mt-1">{EMAIL}</p>
                  </div>
                </div>
                 
                 <div className="flex items-start">
                  <div className="flex-shrink-0 bg-gray-100 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-gray-600" />
                  </div>
                  <div className="ml-4">
                    <p className="font-medium text-gray-900">Office Hours</p>
                    <p className="text-gray-600 mt-1">Mon - Sat: 10:00 AM - 7:00 PM</p>
                    <p className="text-gray-600">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Placeholder - using an image or iframe would go here */}
            <div className="bg-gray-200 w-full h-64 rounded-xl flex items-center justify-center text-gray-500 text-sm">
                Google Maps Embed Placeholder
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-ca-blue">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ca-blue focus:border-ca-blue outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ca-blue focus:border-ca-blue outline-none transition-colors"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ca-blue focus:border-ca-blue outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Service Interest</label>
                <select id="subject" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ca-blue focus:border-ca-blue outline-none transition-colors text-gray-600">
                  <option>Select a service...</option>
                  <option>Audit & Assurance</option>
                  <option>Taxation</option>
                  <option>GST Compliance</option>
                  <option>Business Consulting</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ca-blue focus:border-ca-blue outline-none transition-colors"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-ca-blue text-white font-bold py-3 rounded-md hover:bg-blue-800 transition-colors shadow-md"
              >
                SendMessage
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};