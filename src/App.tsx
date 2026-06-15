import React, { useState } from 'react';
import { LanguageProvider } from './components/LanguageContext';
import { ThemeProvider } from './components/ThemeContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Advantages } from './components/Advantages';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Prices } from './components/Prices';
import { Warranty } from './components/Warranty';
import { Reviews } from './components/Reviews';
import { LeadForm } from './components/LeadForm';
import { Contacts } from './components/Contacts';
import { Footer } from './components/Footer';

// Inner component to access theme classes appropriately in a provider
const MainLayout: React.FC = () => {
  // Common state guiding selection from Services or Prices cards directly into our reservation system
  const [selectedService, setSelectedService] = useState<string>('Тонировка');

  const handleSelectService = (service: string) => {
    setSelectedService(service);
    
    // Smooth scrolling down to the reservation system
    const element = document.querySelector('#lead-form');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] dark:bg-[#0D0D0D] dark:text-white transition-colors duration-300 font-sans antialiased overflow-x-hidden selection:bg-[#F5C542] selection:text-black">
      {/* Header element */}
      <Header />

      {/* Main pages container layout */}
      <main>
        {/* Full-screen dramatic Hero */}
        <Hero />

        {/* Brand strengths grid */}
        <Advantages />

        {/* Detailed detailing categories */}
        <Services onSelectService={handleSelectService} />

        {/* Portfolio gallery grids with Tab decoders and zoom triggers */}
        <Gallery />

        {/* Service pricing catalogs */}
        <Prices onSelectService={handleSelectService} />

        {/* Guarantee periods and specifications */}
        <Warranty />

        {/* Customer reviews sliders */}
        <Reviews />

        {/* Contact form and auto selection hooks */}
        <LeadForm selectedService={selectedService} />

        {/* Operational coordinates section */}
        <Contacts />
      </main>

      {/* Professional informational footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <MainLayout />
      </ThemeProvider>
    </LanguageProvider>
  );
}
