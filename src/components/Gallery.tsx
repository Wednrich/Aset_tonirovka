import React, { useState } from 'react';
import { useTranslation } from './LanguageContext';
import { X, ZoomIn, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GalleryItem {
  url: string;
  category: 'tinting' | 'bodyArmor' | 'lights' | 'biled' | 'heater';
  title: string;
  description: string;
}

export const Gallery: React.FC = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab ] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      url: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=800&auto=format&fit=crop",
      category: 'tinting',
      title: "Премиальное Тонирование",
      description: "Тонирование боковых стекол 5% светопропускаемости"
    },
    {
      url: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=800&auto=format&fit=crop",
      category: 'tinting',
      title: "Атермальная Пленка",
      description: "Оклейка лобового стекла премиальной атермальной пленкой из Кореи"
    },
    {
      url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop",
      category: 'tinting',
      title: "Тонирование в круг",
      description: "Полная тонировка спортивного кузова японской металлизированной пленкой"
    },
    {
      url: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=800&auto=format&fit=crop",
      category: 'bodyArmor',
      title: "Бронирование капота",
      description: "Антигравийный ультрапрочный полиуретан на капот нового внедорожника"
    },
    {
      url: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?q=80&w=800&auto=format&fit=crop",
      category: 'bodyArmor',
      title: "Защита кузова PPF",
      description: "Полное бронирование передней части кузова от сколов, царапин и жуков"
    },
    {
      url: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800&auto=format&fit=crop",
      category: 'bodyArmor',
      title: "Глянцевый полиуретан",
      description: "Защита порогов и зон риска прочной оригинальной пленкой"
    },
    {
      url: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800&auto=format&fit=crop",
      category: 'lights',
      title: "Бронирование оптики",
      description: "Защитная полиуретановая бронепленка на адаптивные LED фары автомобиля"
    },
    {
      url: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=800&auto=format&fit=crop",
      category: 'lights',
      title: "Полировка и тонирование фар",
      description: "Глубокая очистка, шлифовка стекол фар и оклейка легким притемненным полиуретаном"
    },
    {
      url: "https://images.unsplash.com/photo-1554223140-896e43e59c6e?q=80&w=800&auto=format&fit=crop",
      category: 'biled',
      title: "Установка Bi-LED линз",
      description: "Замена старого штатного ксенона на яркие двухчиповые Bi-LED модули повышенной дальности"
    },
    {
      url: "https://images.unsplash.com/photo-1607603750909-408e19413227?q=80&w=800&auto=format&fit=crop",
      category: 'biled',
      title: "Супер Яркий Безопасный Свет",
      description: "Регулировка светотеневой границы на стенде после инсталляции Bi-LED оптики"
    },
    {
      url: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?q=80&w=800&auto=format&fit=crop",
      category: 'heater',
      title: "Диагностика отопителя",
      description: "Демонтаж торпедо и полная замена радиатора печки на оригинальный медный элемент"
    },
    {
      url: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=800&auto=format&fit=crop",
      category: 'heater',
      title: "Замена мотора печки",
      description: "Обслуживание климат контроля, чистка воздуховодов и замена отопителя салона"
    }
  ];

  const filteredItems = activeTab === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeTab);

  const tabs = [
    { key: 'all', label: t.gallery.all },
    { key: 'tinting', label: t.gallery.tinting },
    { key: 'bodyArmor', label: t.gallery.bodyArmor },
    { key: 'lights', label: t.gallery.lights },
    { key: 'biled', label: t.gallery.biled },
    { key: 'heater', label: t.gallery.heater }
  ];

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev! - 1));
    }
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev! + 1));
    }
  };

  return (
    <section id="gallery" className="py-24 bg-[#F8F8F8] dark:bg-[#0D0D0D] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-bold tracking-widest text-[#F5C542] uppercase font-mono">
            {t.nav.gallery}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-neutral-900 dark:text-white mt-1">
            {t.gallery.title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 mt-4 leading-relaxed">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Filter Tab Deck */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" id="gallery-tabs-row">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                setLightboxIndex(null);
              }}
              className={`text-xs sm:text-sm font-semibold px-4 sm:px-6 py-2.5 rounded-full transition-all duration-300 pointer-events-auto border ${
                activeTab === tab.key
                  ? 'bg-neutral-900 border-neutral-900 text-white dark:bg-[#F5C542] dark:border-[#F5C542] dark:text-black shadow-lg shadow-neutral-900/10 dark:shadow-[#F5C542]/20'
                  : 'bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300 dark:bg-[#1A1A1A] dark:border-white/5 dark:text-neutral-400 dark:hover:border-white/10 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Grid Layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          id="gallery-items-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.url}
                onClick={() => setLightboxIndex(index)}
                className="group relative h-72 rounded-2xl overflow-hidden border border-neutral-200/50 dark:border-white/5 bg-white dark:bg-[#1A1A1A] cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-300"
                id={`gallery-item-${index}`}
              >
                {/* Image element with required attributes */}
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Glassmorphism gradient background */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

                {/* Floating zoom trigger badge */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#F5C542] text-black flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 shadow-md">
                  <ZoomIn className="w-5 h-5" />
                </div>

                {/* Hover title & info deck */}
                <div className="absolute bottom-0 left-0 w-full p-6 text-white translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#F5C542]">
                    {t.gallery[item.category] || item.category}
                  </span>
                  <h3 className="text-lg font-bold mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-300 mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state fallback */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 flex flex-col items-center justify-center" id="gallery-empty-state">
            <ImageIcon className="w-12 h-12 text-neutral-400 mb-4" />
            <p className="text-neutral-500 font-medium">Нет примеров в данной категории</p>
          </div>
        )}

      </div>

      {/* Production-Ready Lightbox Slideshow Modal Container */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center select-none"
            onClick={() => setLightboxIndex(null)}
            id="gallery-lightbox-modal"
          >
            {/* Header controls inside Lightbox */}
            <div className="absolute top-4 left-0 w-full px-6 flex items-center justify-between text-white z-10">
              <span className="text-sm font-semibold font-mono tracking-wider">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="w-11 h-11 rounded-full bg-neutral-900/50 hover:bg-neutral-800 flex items-center justify-center text-white border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                aria-label={t.gallery.lightboxClose}
                id="lightbox-close-btn"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Slideshow main image container */}
            <div className="relative max-w-5xl max-h-[75vh] w-full px-4 flex items-center justify-center">
              {/* Previous trigger button */}
              <button
                onClick={handlePrev}
                className="absolute left-6 md:-left-12 w-12 h-12 rounded-full bg-neutral-900/50 hover:bg-neutral-800 border border-white/10 hover:border-white/20 flex items-center justify-center text-white transition-all cursor-pointer z-10"
                aria-label="Previous image"
                id="lightbox-prev-btn"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.img
                key={filteredItems[lightboxIndex].url}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                src={filteredItems[lightboxIndex].url}
                alt={filteredItems[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] max-w-full object-contain rounded-lg shadow-2xl scale-100 hover:scale-[1.01] transition-transform duration-300"
                onClick={(e) => e.stopPropagation()} // Prevent closing on click of image
              />

              {/* Next trigger button */}
              <button
                onClick={handleNext}
                className="absolute right-6 md:-right-12 w-12 h-12 rounded-full bg-neutral-900/50 hover:bg-neutral-800 border border-white/10 hover:border-white/20 flex items-center justify-center text-white transition-all cursor-pointer z-10"
                aria-label="Next image"
                id="lightbox-next-btn"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Explanatory Caption Panel */}
            <div 
              className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-xl text-center px-6 text-white z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <h4 className="text-xl font-bold tracking-tight text-[#F5C542]">
                {filteredItems[lightboxIndex].title}
              </h4>
              <p className="text-sm text-neutral-300 mt-2">
                {filteredItems[lightboxIndex].description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
