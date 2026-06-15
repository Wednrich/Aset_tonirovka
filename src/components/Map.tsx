import React from 'react';
import { useTranslation } from './LanguageContext';
import { MapPin, Globe } from 'lucide-react';

export const Map: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full h-full relative rounded-2xl overflow-hidden border border-neutral-200/50 dark:border-white/5 shadow-lg bg-neutral-100 dark:bg-[#1A1A1A]" id="map-parent-frame">
      {/* Premium overlay indicating exact location properties */}
      <div className="absolute top-4 left-4 z-10 bg-white/95 dark:bg-[#1A1A1A]/95 border border-neutral-200 dark:border-white/5 p-4 rounded-xl shadow-xl max-w-xs backdrop-blur-sm">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 rounded-lg bg-[#F5C542]/20 text-[#F5C542] flex items-center justify-center flex-shrink-0 mt-0.5">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold font-mono tracking-wider text-neutral-500 dark:text-neutral-400 uppercase">
              {t.contacts.addressLabel}
            </h4>
            <p className="text-sm font-bold text-neutral-900 dark:text-white mt-1 leading-normal">
              {t.common.city}, {t.common.address}
            </p>
          </div>
        </div>
      </div>

      {/* Embedding responsive detailed open-street map or Yandex Map centered on Amangeldy 25/2 Arkalyk */}
      <iframe
        src="https://maps.google.com/maps?q=%D0%90%D1%80%D0%BA%D0%B0%D0%BB%D1%8B%D0%BA,%20%D0%90%D0%BC%D0%B0%D0%BD%D0%B3%D0%B5%D0%BB%D1%8C%D0%B4%D1%8B%2025/2&t=&z=16&ie=UTF8&iwloc=&output=embed"
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: '380px' }}
        allowFullScreen={false}
        loading="lazy"
        referrerPolicy="no-referrer"
        title="Aset Тонировка Location Map"
        id="map-iframe-embed"
      />
    </div>
  );
};
