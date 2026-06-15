import React from 'react';
import { useTranslation } from './LanguageContext';
import { SunDim, Shield, Eye, Box, Lightbulb, Flame, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesProps {
  onSelectService: (serviceKey: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const { t } = useTranslation();

  const servicesList = [
    {
      key: "Тонировка",
      icon: <SunDim className="w-8 h-8 text-[#F5C542]" />,
      title: t.services.tintingTitle,
      description: t.services.tintingDesc,
      tag: "1 год гарантии",
      bgImage: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=600&auto=format&fit=crop"
    },
    {
      key: "Бронепленка кузова",
      icon: <Shield className="w-8 h-8 text-[#F5C542]" />,
      title: t.services.bodyArmorTitle,
      description: t.services.bodyArmorDesc,
      tag: "1 год гарантии",
      bgImage: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=600&auto=format&fit=crop"
    },
    {
      key: "Бронепленка фар",
      icon: <Eye className="w-8 h-8 text-[#F5C542]" />,
      title: t.services.lightArmorTitle,
      description: t.services.lightArmorDesc,
      tag: "1 год гарантии",
      bgImage: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600&auto=format&fit=crop"
    },
    {
      key: "Защитная пленка пластика",
      icon: <Box className="w-8 h-8 text-[#F5C542]" />,
      title: t.services.plasticArmorTitle,
      description: t.services.plasticArmorDesc,
      tag: "Премиум уход",
      bgImage: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=600&auto=format&fit=crop"
    },
    {
      key: "Полировка фар",
      icon: <Lightbulb className="w-8 h-8 text-[#F5C542]" />,
      title: t.services.lightPolishingTitle,
      description: t.services.lightPolishingDesc,
      tag: "Яркий свет",
      bgImage: "https://images.unsplash.com/photo-1607603750909-408e19413227?q=80&w=600&auto=format&fit=crop"
    },
    {
      key: "Установка Bi-LED",
      icon: <Lightbulb className="w-8 h-8 text-blue-400" />,
      title: t.services.biledTitle,
      description: t.services.biledDesc,
      tag: "6 месяцев гарантии",
      bgImage: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=600&auto=format&fit=crop"
    },
    {
      key: "Замена печки",
      icon: <Flame className="w-8 h-8 text-orange-400" />,
      title: t.services.heaterTitle,
      description: t.services.heaterDesc,
      tag: "Теплый салон",
      bgImage: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white dark:bg-[#111111] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content section */}
        <div className="mb-16 md:flex md:items-end md:justify-between">
          <div className="max-w-3xl">
            <span className="text-sm font-bold tracking-widest text-[#F5C542] uppercase font-mono">
              {t.services.orderBtn}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-neutral-900 dark:text-white mt-1">
              {t.services.title}
            </h2>
            <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 mt-4 leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>
        </div>

        {/* Dynamic Service Cards Grid Layout with interactive zoom and selection logic */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid-list">
          {servicesList.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="group relative bg-[#F8F8F8] dark:bg-[#1A1A1A] rounded-2xl border border-neutral-200/50 dark:border-white/5 overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-[#F5C542]/5 transition-all duration-300"
              id={`service-card-${index}`}
            >
              {/* Service Cover Picture with custom backdrop zoom */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out scale-100 group-hover:scale-110 bg-no-referrer"
                  style={{ backgroundImage: `url('${service.bgImage}')` }}
                />
                
                {/* Visual Cover overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#F8F8F8] dark:from-[#1A1A1A] via-[#F8F8F8]/45 dark:via-[#1A1A1A]/40 to-black/30" />
                
                {/* Floating Service Badge */}
                <div className="absolute top-4 right-4 bg-black/60 dark:bg-[#F5C542] text-[#F5C542] dark:text-black font-semibold text-[11px] font-mono tracking-wider px-3 py-1 rounded-full uppercase border border-[#F5C542]/30 dark:border-transparent select-none backdrop-blur-sm">
                  {service.tag}
                </div>

                {/* Floating Service Icon container */}
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/90 dark:bg-black/90 border border-[#F5C542]/30 text-black dark:text-white rounded-xl flex items-center justify-center shadow-lg backdrop-blur-sm group-hover:bg-[#F5C542] group-hover:text-black transition-colors duration-300">
                  {service.icon}
                </div>
              </div>

              {/* Service Text Metadata */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-[#F5C542] transition-colors duration-200">
                  {service.title}
                </h3>
                
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6 leading-relaxed min-h-[3.75rem]">
                  {service.description}
                </p>

                {/* Call to action element */}
                <button
                  onClick={() => onSelectService(service.key)}
                  className="w-full py-3 px-4 rounded-xl bg-neutral-200 hover:bg-[#F5C542] hover:text-black dark:bg-[#252525] dark:hover:bg-[#F5C542] text-neutral-900 dark:text-white dark:hover:text-black font-semibold text-sm transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2"
                  id={`service-cta-btn-${index}`}
                >
                  <span>{t.services.orderBtn}</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
