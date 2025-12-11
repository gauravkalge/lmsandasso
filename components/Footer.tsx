import React from 'react';
import { Phone, Mail, MapPin, Facebook, Linkedin, Twitter } from 'lucide-react';
import { FIRM_NAME, ADDRESS, PHONE, EMAIL } from '../constants';
import { Page } from '../types';

interface FooterProps {
  setPage: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ setPage }) => {
  return (
    <footer className="bg-ca-blue text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-serif font-bold mb-4 text-white">L M SUNDESHA</h3>
            <p className="text-blue-100 text-sm mb-4 leading-relaxed">
              We are a team of distinguished chartered accountants, corporate financial advisors and tax consultants in India. Our firm represents a coalition of specialized skills that is geared to offer sound financial solutions and advices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-200 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 border-b border-ca-orange inline-block pb-1">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setPage(Page.HOME)} className="text-blue-100 hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => setPage(Page.ABOUT)} className="text-blue-100 hover:text-white transition-colors">About Us</button></li>
              <li><button onClick={() => setPage(Page.SERVICES)} className="text-blue-100 hover:text-white transition-colors">Our Services</button></li>
              <li><button onClick={() => setPage(Page.CONTACT)} className="text-blue-100 hover:text-white transition-colors">Contact</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4 border-b border-ca-green inline-block pb-1">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="mr-3 h-5 w-5 text-ca-orange flex-shrink-0" />
                <span className="text-blue-100">{ADDRESS}</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-3 h-5 w-5 text-ca-orange flex-shrink-0" />
                <span className="text-blue-100">{PHONE}</span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-3 h-5 w-5 text-ca-orange flex-shrink-0" />
                <span className="text-blue-100">{EMAIL}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800 pt-6 text-center text-xs text-blue-300">
          <p>&copy; {new Date().getFullYear()} {FIRM_NAME}. All rights reserved.</p>
          <p className="mt-1">Designed adhering to ICAI Logo Guidelines 2023.</p>
        </div>
      </div>
    </footer>
  );
};