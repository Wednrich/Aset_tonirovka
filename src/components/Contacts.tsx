import React from 'react';
import { useTranslation } from './LanguageContext';
import { MapPin, Phone, MessageSquare, Clock, Globe } from 'lucide-react';
import { Map } from './Map';
import { motion } from 'motion/react';

export const Contacts: React.FC = () => {
  const { t } = useTranslation();

  const infoList = [
    {
      icon: <MapPin className="w-5 h-5 text-[#F5C542]" />,
      label: t.contacts.addressLabel,
      value: `${t.common.city}, ${t.common.address}`,
      href: "https://maps.google.com/?q=Аркалык,Амангельды+25/2"
    },
    {
      icon: <Phone className="w-5 h-5 text-[#F5C542]" />,
      label: t.contacts.phoneLabel,
      value: t.common.phone,
      href: `tel:+77073316782`
    },
    {
      icon: <Clock className="w-5 h-5 text-[#F5C542]" />,
      label: t.contacts.scheduleLabel,
      value: t.common.workHours,
      href: null
    },
    {
      icon: <MessageSquare className="w-5 h-5 text-green-400" />,
      label: t.contacts.socialsLabel,
      value: "WhatsApp - Круглосуточно",
      href: "https://wa.me/77073316782"
    }
  ];

  return (
    <section id="contacts" className="py-24 bg-[#F8F8F8] dark:bg-[#0D0D0D] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold tracking-widest text-[#F5C542] uppercase font-mono">
            📍 {t.nav.contacts}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-neutral-900 dark:text-white mt-1">
            {t.contacts.title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 mt-4 leading-relaxed">
            {t.contacts.subtitle}
          </p>
        </div>

        {/* Layout Grid: Coordinates Left, Map Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contacts-block-row">
          
          {/* Coordinates - lg:col-span-5 */}
          <div className="lg:col-span- così space-y-4 lg:col-span-5 flex flex-col justify-between" id="contacts-text-wrap">
            <div className="space-y-6">
              {infoList.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white dark:bg-[#1A1A1A] border border-neutral-200/50 dark:border-white/5 p-6 rounded-2xl shadow-sm flex items-start space-x-4 hover:shadow-md transition-shadow duration-300"
                  id={`contact-info-card-${index}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-[#2A2A2A] flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xs font-mono font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                      {item.label}
                    </h3>
                    
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        className="text-base font-bold text-neutral-900 dark:text-white hover:text-[#F5C542] dark:hover:text-[#F5C542] block mt-1 transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-base font-bold text-neutral-900 dark:text-white mt-1">
                        {item.value}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Consultation Badge */}
            <div className="mt-8 p-6 bg-[#F5C542]/10 border border-[#F5C542]/20 rounded-2xl">
              <span className="text-[10px] font-mono font-bold text-[#F5C542] uppercase block tracking-wider">
                {t.common.consultation}
              </span>
              <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 mt-2 leading-relaxed">
                Наш центр работает круглосуточно. Вы можете приехать на оклейку или замену печки в любое удобное время, предварительно согласовав визит по телефону или в WhatsApp.
              </p>
            </div>
          </div>

          {/* Connected Map - lg:col-span-7 */}
          <div className="lg:col-span-7 h-[380px] lg:h-auto" id="contacts-map-wrap">
            <Map />
          </div>

        </div>

      </div>
    </section>
  );
};
