import React from 'react';
import { useTranslation } from './LanguageContext';
import { Award, Layers, ShieldCheck, Clock, Car, MessageCircleQuestion } from 'lucide-react';
import { motion } from 'motion/react';

export const Advantages: React.FC = () => {
  const { t } = useTranslation();

  const cards = [
    {
      icon: <Award className="w-6 h-6 text-[#F5C542]" />,
      title: t.advantages.expTitle,
      description: t.advantages.expDesc,
    },
    {
      icon: <Layers className="w-6 h-6 text-[#F5C542]" />,
      title: t.advantages.materialsTitle,
      description: t.advantages.materialsDesc,
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#F5C542]" />,
      title: t.advantages.warrantyTitle,
      description: t.advantages.warrantyDesc,
    },
    {
      icon: <Clock className="w-6 h-6 text-[#F5C542]" />,
      title: t.advantages.scheduleTitle,
      description: t.advantages.scheduleDesc,
    },
    {
      icon: <Car className="w-6 h-6 text-[#F5C542]" />,
      title: t.advantages.allCarsTitle,
      description: t.advantages.allCarsDesc,
    },
    {
      icon: <MessageCircleQuestion className="w-6 h-6 text-[#F5C542]" />,
      title: t.advantages.consultTitle,
      description: t.advantages.consultDesc,
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section id="advantages" className="py-24 bg-[#F8F8F8] dark:bg-[#0D0D0D] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-bold tracking-widest text-[#F5C542] uppercase font-mono">
              {t.common.title}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-neutral-900 dark:text-white mt-1">
              {t.advantages.title}
            </h2>
            <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 mt-4 leading-relaxed">
              {t.advantages.subtitle}
            </p>
          </motion.div>
        </div>

        {/* Dynamic Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="advantages-cards-grid"
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-white dark:bg-[#1A1A1A] border border-neutral-200/60 dark:border-white/5 rounded-2xl p-8 shadow-sm hover:shadow-xl dark:hover:shadow-[#F5C542]/5 transition-all duration-300 relative overflow-hidden group focus-within:ring-2 focus-within:ring-[#F5C542]/55"
              id={`advantage-card-${index}`}
            >
              {/* Premium Gradient Hover Lighting */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#F5C542]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              {/* Icon Capsule */}
              <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-[#2A2A2A] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#F5C542]/20 transition-all duration-300">
                {card.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-[#F5C542] transition-colors duration-200">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
