import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/pages/HomePage';
import { ServicesPage } from './components/pages/ServicesPage';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { ServiceDetailPage } from './components/pages/ServiceDetailPage';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [currentServiceId, setCurrentServiceId] = useState<string | null>(null);

  // Scroll to top on page change
  useEffect(() => {
    // Only scroll to top if we are not switching between services (handled in Detail Page)
    // Actually, just scroll to top on any page change is good behavior generally
    if (currentPage !== Page.SERVICE_DETAIL) {
        window.scrollTo(0, 0);
    }
  }, [currentPage]);

  const handleServiceClick = (id: string) => {
    setCurrentServiceId(id);
    setCurrentPage(Page.SERVICE_DETAIL);
    // Detail page handles scrolling in its own useEffect
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return <HomePage setPage={setCurrentPage} onServiceClick={handleServiceClick} />;
      case Page.SERVICES:
        return <ServicesPage setPage={setCurrentPage} onServiceClick={handleServiceClick} />;
      case Page.ABOUT:
        return <AboutPage />;
      case Page.CONTACT:
        return <ContactPage />;
      case Page.SERVICE_DETAIL:
        return currentServiceId ? (
          <ServiceDetailPage 
            serviceId={currentServiceId} 
            setPage={setCurrentPage} 
            onServiceClick={handleServiceClick}
          /> 
        ) : (
          <ServicesPage setPage={setCurrentPage} onServiceClick={handleServiceClick} />
        );
      default:
        return <HomePage setPage={setCurrentPage} onServiceClick={handleServiceClick} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-slate-800">
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      <main className="flex-grow">
        <div key={`${currentPage}-${currentServiceId}`} className="animate-fade-in">
          {renderPage()}
        </div>
      </main>
      <Footer setPage={setCurrentPage} />
    </div>
  );
};

export default App;