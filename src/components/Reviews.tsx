import React, { useState, useEffect } from 'react';
import { useTranslation } from './LanguageContext';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ReviewItem {
  name: string;
  vehicle: string;
  rating: number;
  text: string;
}

export const Reviews: React.FC = () => {
  const { language, t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);

  const reviewsData: Record<'ru' | 'kz', ReviewItem[]> = {
    ru: [
      {
        name: "Алибек К.",
        vehicle: "Toyota Land Cruiser 200",
        rating: 5,
        text: "Тонировал здесь свой Крузак. Ребята настоящие мастера своего дела! Сделали невероятно быстро, пленка сидит идеально по краям шелкографии, ни единого пузырька или пылинки. Мои наилучшие рекомендации всем автовладельцам!"
      },
      {
        name: "Дмитрий Н.",
        vehicle: "Toyota Camry 55",
        rating: 5,
        text: "Инсталлировал Bi-LED линзы вместо помутневшего штатного ксенона. Разница колоссальная! Дорогу видно мокрой ночью как днем, теневая граница выставлена снайперски ровно. Настоящий премиум свет, который стоит своих денег."
      },
      {
        name: "Айгерим С.",
        vehicle: "Kia Sportage 2021",
        rating: 5,
        text: "Заказывала полную полировку оптики передних фар и оклейку защитным полиуретаном. Старые мутные фары преобразились до неузнаваемости, стали абсолютно хрустальными! Вежливый и обходительный мастер, спасибо огромное!"
      },
      {
        name: "Руслан Т.",
        vehicle: "Volkswagen Passat B7",
        rating: 5,
        text: "Приезжал по поводу барахлившей печки (в салоне дуло холодом). Выполнили замену радиатора печки. Для этого пришлось разбирать переднюю панель. Собрали все идеально аккуратно — ни единого скрипа, крепежи все на месте. В салоне теперь настоящий Ташкент!"
      },
      {
        name: "Марат Б.",
        vehicle: "Hyundai Tucson",
        rating: 5,
        text: "Решил защитить новый Tucson от сколов. Оклейка капота, зон под ручками, кромок дверей оригинальным броне полиуретаном. Ребята сделали ювелирные срезы, переходы пленок совсем не заметны на ЛКП. Работа 10 из 10!"
      },
      {
        name: "Сергей В.",
        vehicle: "Lexus RX 350",
        rating: 5,
        text: "Доверяю тонировать свои машины только Асету. Это авто уже третье по счету у него в боксах. Колоссальный опыт более 16 лет работы чувствуется на каждом шагу — от раскроя до формовки. Всегда эталонное качество."
      }
    ],
    kz: [
      {
        name: "Әлібек Қ.",
        vehicle: "Toyota Land Cruiser 200",
        rating: 5,
        text: "Осында өзімнің Крузагімді тонировкаладым. Жігіттер өз ісінің нағыз шеберлері! Өте жылдам жасады, пленка шеттеріне мінсіз жабысты, бірде-бір көпіршік немесе шаң жоқ. Барлық көлік иелеріне кеңес беремін!"
      },
      {
        name: "Дмитрий Н.",
        vehicle: "Toyota Camry 55",
        rating: 5,
        text: "Күңгірттенген стандартты ксенон орнына Bi-LED линзаларын орнаттым. Айырмашылығы өте үлкен! Түнде жол күндізгідей анық көрінеді, жарық шекарасы дәл бапталған. Нағыз премиум деңгейдегі жарық, бағасына әбден татиды."
      },
      {
        name: "Әйгерім С.",
        vehicle: "Kia Sportage 2021",
        rating: 5,
        text: "Алдыңғы фараларды толық жылтыратуға және қорғаныс полиуретан жапсыруға тапсырыс бердім. Ескі күңгірт фаралар жаңа сияқты жарқырап кетті, мүлдем хрусталь секілді! Өте сыпайы шебер, сіздерге мың алғыс!"
      },
      {
        name: "Руслан Т.",
        vehicle: "Volkswagen Passat B7",
        rating: 5,
        text: "Пештің дұрыс жұмыс істемеуіне байланысты (суық үрлеп тұрды) келдім. Пеш радиаторын ауыстырды. Ол үшін алдыңғы панельді бөлшектеу қажет болды. Бәрін өте мұқият жинап берді — бірде-бір сықыр жоқ. Салонның іші енді керемет жылы!"
      },
      {
        name: "Марат Б.",
        vehicle: "Hyundai Tucson",
        rating: 5,
        text: "Жаңа Tucson-ды қиыршық тас сызаттарынан қорғауды шештім. Капотты, есік тұтқаларын, есік жиектерін түпнұсқа полиуретанмен қаптады. Жігіттер пышақ кесігін керемет тегіс жасаған, пленка мүлдем байқалмайды. Мінсіз жұмыс!"
      },
      {
        name: "Сергей В.",
        vehicle: "Lexus RX 350",
        rating: 5,
        text: "Көліктерімді тонировкалауды тек Асетке сеніп тапсырамын. Бұл көлік оның қолынан өткен үшінші машина. 16 жылдан астам мол тәжірибесі жұмыстың әр сәтінде сезіледі. Жұмыс сапасы әрқашан жоғары деңгейде."
      }
    ]
  };

  const currentReviews = reviewsData[language] || reviewsData['ru'];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? currentReviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === currentReviews.length - 1 ? 0 : prev + 1));
  };

  // Autoplay functionality - slide change every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(interval);
  }, [activeIndex, language]);

  return (
    <section id="reviews" className="py-24 bg-[#F8F8F8] dark:bg-[#0D0D0D] transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold tracking-widest text-[#F5C542] uppercase font-mono">
            ★ {t.nav.reviews}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-neutral-900 dark:text-white mt-1">
            {t.reviews.title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 mt-4 leading-relaxed">
            {t.reviews.subtitle}
          </p>
        </div>

        {/* Carousel Slider Panel */}
        <div className="max-w-4xl mx-auto relative px-4 md:px-12" id="reviews-slider-wrap">
          
          <div className="relative overflow-hidden min-h-[340px] sm:min-h-[280px] flex items-center justify-center">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={`${language}-${activeIndex}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="bg-white dark:bg-[#1A1A1A] border border-neutral-200/50 dark:border-white/5 rounded-3xl p-6 sm:p-10 shadow-xl relative w-full"
                id={`review-slide-${activeIndex}`}
              >
                {/* Beautiful background decorative Quote */}
                <span className="absolute top-6 right-8 text-neutral-100 dark:text-white/5 pointer-events-none">
                  <Quote className="w-20 h-20 fill-current" />
                </span>

                <div className="flex items-center space-x-1 mb-4" id="review-stars-row">
                  {[...Array(currentReviews[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[#F5C542] fill-current" />
                  ))}
                </div>

                {/* Testimonial body text */}
                <blockquote className="text-neutral-700 dark:text-neutral-300 font-sans text-sm sm:text-base md:text-lg leading-relaxed italic pr-4">
                  “{currentReviews[activeIndex].text}”
                </blockquote>

                {/* Author footer card details */}
                <div className="mt-8 flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-bold text-neutral-900 dark:text-white">
                      {currentReviews[activeIndex].name}
                    </h4>
                    <p className="text-xs font-mono font-bold text-neutral-500 dark:text-neutral-400 mt-1">
                      {currentReviews[activeIndex].vehicle}
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

          {/* Navigational Arrow Triggers */}
          <div className="flex items-center justify-center space-x-4 mt-8" id="reviews-buttons-row">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-neutral-200 dark:border-white/10 bg-white hover:bg-neutral-50 dark:bg-[#1A1A1A] dark:hover:bg-[#252525] text-neutral-700 dark:text-neutral-200 hover:text-black dark:hover:text-[#F5C542] hover:border-neutral-300 dark:hover:border-white/20 transition-all shadow-md flex items-center justify-center cursor-pointer"
              aria-label="Previous review"
              id="review-prev-btn"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Pagination Bullet Indicators */}
            <div className="flex items-center space-x-2">
              {currentReviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === index 
                      ? 'w-6 bg-neutral-950 dark:bg-[#F5C542]' 
                      : 'w-2.5 bg-neutral-300 dark:bg-white/20'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-neutral-200 dark:border-white/10 bg-white hover:bg-neutral-50 dark:bg-[#1A1A1A] dark:hover:bg-[#252525] text-neutral-700 dark:text-neutral-200 hover:text-black dark:hover:text-[#F5C542] hover:border-neutral-300 dark:hover:border-white/20 transition-all shadow-md flex items-center justify-center cursor-pointer"
              aria-label="Next review"
              id="review-next-btn"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
