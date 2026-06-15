import React from 'react';
import { useTranslation } from './LanguageContext';
import { CirclePercent, ArrowRight, TableProperties, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface PriceItem {
  serviceKey: 'tinting' | 'bodyArmor' | 'lightsArmor' | 'lightsPolishing' | 'biledInstall' | 'heaterReplace';
  basePrice: string;
}

interface PricesProps {
  onSelectService: (serviceKey: string) => void;
}

export const Prices: React.FC<PricesProps> = ({ onSelectService }) => {
  const { t } = useTranslation();

  const pricesData: PriceItem[] = [
    {
      serviceKey: 'tinting',
      basePrice: '25 000'
    },
    {
      serviceKey: 'bodyArmor',
      basePrice: '250 000'
    },
    {
      serviceKey: 'lightsArmor',
      basePrice: '20 000'
    },
    {
      serviceKey: 'lightsPolishing',
      basePrice: '5 000'
    },
    {
      serviceKey: 'biledInstall',
      basePrice: '80 000'
    },
    {
      serviceKey: 'heaterReplace',
      basePrice: '30 000'
    }
  ];

  // Helper matching the keys inside TranslationSchema.prices
  const getServiceName = (key: string): string => {
    switch (key) {
      case 'tinting': return t.prices.tinting;
      case 'bodyArmor': return t.prices.bodyArmor;
      case 'lightsArmor': return t.prices.lightsArmor;
      case 'lightsPolishing': return t.prices.lightsPolishing;
      case 'biledInstall': return t.prices.biledInstall;
      case 'heaterReplace': return t.prices.heaterReplace;
      default: return "";
    }
  };

  const getFormSelectionKey = (key: string): string => {
    switch (key) {
      case 'tinting': return 'Тонировка';
      case 'bodyArmor': return 'Бронепленка кузова';
      case 'lightsArmor': return 'Бронепленка фар';
      case 'lightsPolishing': return 'Полировка фар';
      case 'biledInstall': return 'Установка Bi-LED';
      case 'heaterReplace': return 'Замена печки';
      default: return 'Другое';
    }
  };

  return (
    <section id="prices" className="py-24 bg-white dark:bg-[#111111] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold tracking-widest text-[#F5C542] uppercase font-mono">
            {t.prices.currency} {t.nav.prices}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-neutral-900 dark:text-white mt-1">
            {t.prices.title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 mt-4 leading-relaxed">
            {t.prices.subtitle}
          </p>
        </div>

        {/* Pricing Layout Container */}
        <div className="max-w-4xl mx-auto" id="prices-layout-wrap">
          <div className="bg-[#F8F8F8] dark:bg-[#1A1A1A] border border-neutral-200/50 dark:border-white/5 rounded-3xl overflow-hidden shadow-xl" id="prices-box">
            
            {/* Header column layout */}
            <div className="hidden sm:grid grid-cols-12 gap-4 px-8 py-5 border-b border-neutral-200 dark:border-white/5 bg-neutral-100 dark:bg-black/20 text-xs font-mono font-bold tracking-wider text-neutral-500 dark:text-neutral-400 uppercase">
              <div className="col-span-7">Название услуги</div>
              <div className="col-span-3 text-right">Начальная стоимость</div>
              <div className="col-span-2 text-right">Действие</div>
            </div>

            {/* List Rows */}
            <div className="divide-y divide-neutral-200 dark:divide-white/5">
              {pricesData.map((item, index) => (
                <div
                  key={item.serviceKey}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center px-6 sm:px-8 py-6 hover:bg-neutral-50 dark:hover:bg-black/10 transition-colors duration-200"
                  id={`price-row-${index}`}
                >
                  {/* Service naming */}
                  <div className="col-span-1 sm:col-span-7">
                    <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white">
                      {getServiceName(item.serviceKey)}
                    </h3>
                  </div>

                  {/* Pricing segment */}
                  <div className="col-span-1 sm:col-span-3 sm:text-right flex sm:block items-baseline space-x-1.5 sm:space-x-0">
                    <span className="text-xs uppercase font-mono text-neutral-500 dark:text-neutral-400">от</span>
                    <span className="text-xl sm:text-2xl font-black text-[#F5C542] ml-1">
                      {item.basePrice}
                    </span>
                    <span className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 ml-1">
                      {t.prices.currency}
                    </span>
                  </div>

                  {/* Action link */}
                  <div className="col-span-1 sm:col-span-2 sm:text-right mt-2 sm:mt-0">
                    <button
                      onClick={() => onSelectService(getFormSelectionKey(item.serviceKey))}
                      className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#F5C542] hover:text-black hover:bg-[#F5C542] dark:hover:text-black border border-[#F5C542]/30 hover:border-[#F5C542] bg-transparent.5 px-4 py-2 rounded-lg transition-all duration-300 cursor-pointer w-full sm:w-auto justify-center"
                      id={`price-order-btn-${index}`}
                    >
                      <span>Расчет</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Disclaimer Info Banner */}
            <div className="p-6 sm:p-8 bg-neutral-100/50 dark:bg-black/20 border-t border-neutral-200 dark:border-white/5 flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-[#F5C542]/10 flex items-center justify-center text-[#F5C542] flex-shrink-0">
                <HelpCircle className="w-5 h-5" />
              </div>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                {t.common.note}
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
