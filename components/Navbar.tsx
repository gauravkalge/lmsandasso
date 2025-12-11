import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', value: Page.HOME },
    { name: 'About Us', value: Page.ABOUT },
    { name: 'Services', value: Page.SERVICES },
    { name: 'Contact', value: Page.CONTACT },
  ];

  const handleNavClick = (page: Page) => {
    setPage(page);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick(Page.HOME)}>
            <Logo />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.value)}
                className={`font-medium transition-colors duration-200 text-sm uppercase tracking-wide ${
                  currentPage === link.value
                    ? 'text-ca-blue border-b-2 border-ca-orange'
                    : 'text-gray-600 hover:text-ca-blue'
                }`}
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => handleNavClick(Page.CONTACT)}
              className="bg-ca-blue text-white px-5 py-2 rounded-md font-medium text-sm hover:bg-opacity-90 transition-all shadow-sm"
            >
              Get Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-ca-blue focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.value)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  currentPage === link.value
                    ? 'bg-blue-50 text-ca-blue'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-ca-blue'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};