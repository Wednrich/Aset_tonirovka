import React, { useEffect, useState } from 'react';
import { useTranslation } from './LanguageContext';
import { MapPin, Phone, Award, MessageSquare, ShieldCheck, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  const { t } = useTranslation();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleConsultationClick = () => {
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
    <section
      id="home"
      className="relative h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-black"
    >
      {/* Background Image with subtle Parallax Zoom effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-referrer scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1920&auto=format&fit=crop')`,
          transform: `translateY(${scrollY * 0.25}px) scale(${1.05 + scrollY * 0.0002})`,
          transition: 'transform 0.1s ease-out'
        }}
      />

      {/* Dramatic Overlay: Dark gradient for visual readability & cinematic look */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

      {/* Luxury Mesh Grid Subtly Layered */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col justify-center pt-20">
        <div className="max-w-3.5xl text-left">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex items-center space-x-2 bg-black/40 border border-[#F5C542]/30 backdrop-blur-md px-3 sm:px-4 py-2 rounded-full mb-6"
            id="hero-tag-badge"
          >
            <span className="w-2 h-2 rounded-full bg-[#F5C542] animate-pulse" />
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#F5C542] uppercase font-mono">
              {t.hero.badge}
            </span>
          </motion.div>

          {/* Premium Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-8xl font-sans font-bold tracking-tight text-white select-none line-clamp-2 md:leading-[1.1] "
            id="hero-main-title"
          >
            ASET <span className="text-[#F5C542] text-shadow-gold">ТОНИРОВКА</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg sm:text-xl md:text-2xl font-sans text-[#F5C542] font-semibold mt-4 tracking-normal"
            id="hero-subtitle"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm sm:text-base md:text-lg text-neutral-300 font-sans mt-4 max-w-2xl leading-relaxed"
            id="hero-description"
          >
            {t.hero.description}
          </motion.p>

          {/* Business Core Metadata Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 max-w-3xl"
            id="hero-metadata-grid"
          >
            {/* Location tag */}
            <div className="flex items-center space-x-3 bg-white/5 border border-white/10 backdrop-blur-md p-3.5 rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#F5C542]/20 flex items-center justify-center text-[#F5C542]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-neutral-400 font-mono font-bold">
                  {t.contacts.addressLabel}
                </p>
                <p className="text-sm font-semibold text-white">
                  {t.common.city}, {t.common.address}
                </p>
              </div>
            </div>

            {/* Experience Card */}
            <div className="flex items-center space-x-3 bg-white/5 border border-white/10 backdrop-blur-md p-3.5 rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#F5C542]/20 flex items-center justify-center text-[#F5C542]">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-neutral-400 font-mono font-bold">
                  {t.common.experienceLabel}
                </p>
                <p className="text-sm font-semibold text-white">
                  {t.common.experienceValue}
                </p>
              </div>
            </div>

            {/* Working Schedule Card */}
            <div className="flex items-center space-x-3 bg-white/5 border border-white/10 backdrop-blur-md p-3.5 rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#F5C542]/20 flex items-center justify-center text-[#F5C542]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-neutral-400 font-mono font-bold">
                  {t.common.workHoursLabel}
                </p>
                <p className="text-sm font-semibold text-white">
                  {t.common.workHours}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mt-10"
            id="hero-actions-container"
          >
            {/* CTA 1: Open Consultation Register */}
            <button
              onClick={handleConsultationClick}
              className="bg-[#F5C542] hover:bg-[#e0b230] text-black font-bold px-8 py-4 rounded-xl text-center shadow-xl hover:shadow-[#F5C542]/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer"
              id="hero-cta-consult"
            >
              {t.hero.ctaPrimary}
            </button>

            {/* CTA 2: WhatsApp Chat */}
            <a
              href="https://wa.me/77073316782"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#1ebd54] text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-[#25D366]/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              id="hero-cta-whatsapp"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
              <span>{t.hero.ctaSecondary}</span>
            </a>

            {/* CTA 3: Call Phone */}
            <a
              href="tel:+77073316782"
              className="flex items-center justify-center space-x-2 border border-white/20 hover:border-[#F5C542] bg-white/5 hover:bg-white/10 text-white font-bold px-8 py-4 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              id="hero-cta-phone"
            >
              <Phone className="w-4 h-4" />
              <span>{t.common.callPhone}</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Animated Chevron guiding down */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-neutral-400 hover:text-white transition-colors duration-200 cursor-pointer"
          onClick={() => {
            const nextSec = document.querySelector('#advantages');
            nextSec?.scrollIntoView({ behavior: 'smooth' });
          }}
          aria-label="Scroll down"
          id="hero-scroll-trigger"
        >
          <ChevronDown className="w-8 h-8 pointer-events-auto text-[#F5C542]" />
        </motion.div>
      </div>
    </section>
  );
};
