import React from 'react';
import { useTranslation } from './LanguageContext';
import { ShieldAlert, ShieldCheck, Milestone, CalendarClock, ShieldX } from 'lucide-react';
import { motion } from 'motion/react';

export const Warranty: React.FC = () => {
  const { t } = useTranslation();

  const warrantyData = [
    {
      title: t.warrantySec.tintingTitle,
      period: t.warrantySec.badgeValue,
      description: t.warrantySec.tintingDesc,
      icon: <ShieldCheck className="w-10 h-10 text-[#F5C542]" />,
      badgeColor: "bg-[#F5C542]/10 border-[#F5C542]/20 text-[#F5C542]"
    },
    {
      title: t.warrantySec.armorTitle,
      period: t.warrantySec.badgeValue,
      description: t.warrantySec.armorDesc,
      icon: <Milestone className="w-10 h-10 text-[#F5C542]" />,
      badgeColor: "bg-[#F5C542]/10 border-[#F5C542]/20 text-[#F5C542]"
    },
    {
      title: t.warrantySec.biledTitle,
      period: t.warrantySec.badgeBiLed,
      description: t.warrantySec.biledDesc,
      icon: <CalendarClock className="w-10 h-10 text-blue-400" />,
      badgeColor: "bg-blue-400/10 border-blue-400/20 text-blue-400"
    }
  ];

  return (
    <section id="warranty" className="py-24 bg-[#F8F8F8] dark:bg-[#0D0D0D] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold tracking-widest text-[#F5C542] uppercase font-mono">
            🛡️ {t.common.warranty}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-neutral-900 dark:text-white mt-1">
            {t.warrantySec.title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 mt-4 leading-relaxed">
            {t.warrantySec.subtitle}
          </p>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="warranty-cards-grid">
          {warrantyData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-[#1A1A1A] border border-neutral-200/50 dark:border-white/5 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
              id={`warranty-card-${index}`}
            >
              {/* Corner accent glow effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-radial-gradient from-[#F5C542]/5 to-transparent rounded-bl-full pointer-events-none" />

              {/* Icon Container */}
              <div className="w-16 h-16 rounded-2xl bg-neutral-100 dark:bg-[#2A2A2A] flex items-center justify-center mb-6 border border-neutral-200/30 dark:border-white/5 group-hover:scale-105 transition-transform duration-300">
                {item.icon}
              </div>

              {/* Period Badge */}
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-4 border ${item.badgeColor} select-none`}>
                {item.period}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">
                {item.title}
              </h3>

              {/* Description info text */}
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
