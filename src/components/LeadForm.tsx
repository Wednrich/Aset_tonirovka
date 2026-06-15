import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from './LanguageContext';
import { FileDown, CheckCircle, MessageSquare, Phone, Send, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LeadFormData } from '../types';

interface LeadFormProps {
  selectedService: string;
}

export const LeadForm: React.FC<LeadFormProps> = ({ selectedService }) => {
  const { t, language } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    success: boolean;
    telegramSent?: boolean;
    telegramDebugLog?: string;
    submittedData?: LeadFormData;
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Schema formulated programmatically inside to allow dynamic language updates for error messages
  const leadSchema = z.object({
    name: z.string().min(1, { message: t.form.validation.required }),
    phone: z.string()
      .min(10, { message: t.form.validation.required })
      .refine((val) => {
        // Basic clean up validation to support standard Kazakh formats like +7 (707) 331 67 82, 8707... etc
        const digits = val.replace(/\D/g, '');
        return digits.length >= 10;
      }, { message: t.form.validation.phoneFormat }),
    carBrand: z.string().min(1, { message: t.form.validation.required }),
    carModel: z.string().min(1, { message: t.form.validation.required }),
    carYear: z.coerce.number()
      .min(1980, { message: t.form.validation.yearMin })
      .max(2027, { message: t.form.validation.yearMax }),
    bodyType: z.string().min(1, { message: t.form.validation.required }),
    service: z.string().min(1, { message: t.form.validation.required }),
    comment: z.string().optional()
  });

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors }
  } = useForm<any>({
    resolver: zodResolver(leadSchema) as any,
    defaultValues: {
      name: '',
      phone: '',
      carBrand: '',
      carModel: '',
      carYear: 2020,
      bodyType: 'Седан',
      service: 'Тонировка',
      comment: ''
    }
  });

  // Sync auto-selection requested from exterior Service or Price cards
  useEffect(() => {
    if (selectedService) {
      setValue('service', selectedService);
    }
  }, [selectedService, setValue]);

  // Handle phone format helper live
  const formatPhoneNumber = (value: string) => {
    if (!value) return value;
    const phoneNumber = value.replace(/[^\d+]/g, ''); // leave only digits and plus
    return phoneNumber;
  };

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitResult(null);

    try {
      const response = await fetch('/api/submit-lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const resJson = await response.json();

      if (response.ok && resJson.success) {
        setSubmitResult({
          success: true,
          telegramSent: resJson.telegramSent,
          telegramDebugLog: resJson.telegramDebugLog,
          submittedData: data
        });
        reset();
      } else {
        setSubmitError(resJson.error || t.common.formError);
      }
    } catch (err: any) {
      console.error(err);
      setSubmitError(t.common.formError);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Pre-formatted high conversion WhatsApp launcher link
  const getWhatsAppLaunchLink = () => {
    if (!submitResult?.submittedData) return "https://wa.me/77073316782";
    const d = submitResult.submittedData;
    const localizedMsg = `Здравствуйте! Меня зовут ${d.name}. Я оставил заявку на сайте.\n🚗 Машина: ${d.carBrand} ${d.carModel} (${d.carYear} г., кузов ${d.bodyType})\n🔧 Услуга: ${d.service}\n💬 Пожелания: ${d.comment || 'нет'}\n📞 Номер: ${d.phone}`;
    return `https://wa.me/77073316782?text=${encodeURIComponent(localizedMsg)}`;
  };

  return (
    <section id="lead-form" className="py-24 bg-neutral-900 text-white relative overflow-hidden" style={{ backgroundColor: '#0D0D0D' }}>
      {/* Visual accents */}
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-[#F5C542]/5 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-[#F5C542]/5 rounded-full blur-[128px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Dynamic CTA Header Block */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center space-x-1.5 bg-[#F5C542]/10 border border-[#F5C542]/20 text-[#F5C542] px-4 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.common.consultation}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-white">
              {t.form.title}
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 mt-4 leading-relaxed max-w-2xl mx-auto">
              {t.form.subtitle}
            </p>
          </motion.div>
        </div>

        {/* Two-Column Grid: Form Left, Fast Contact CTA Cards Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="lead-form-grid">
          
          {/* Reservation form card - lg:col-span-7 */}
          <div className="lg:col-span-7" id="reservation-form-column">
            <div className="bg-[#1A1A1A] border border-white/5 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
              <AnimatePresence mode="wait">
                
                {submitResult ? (
                  // Success State Window
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-8"
                    id="success-submit-state"
                  >
                    <div className="w-20 h-20 rounded-full bg-[#F5C542]/10 border border-[#F5C542]/20 flex items-center justify-center text-[#F5C542] mx-auto mb-6">
                      <CheckCircle className="w-12 h-12" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      {t.form.successTitle}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-400 max-w-md mx-auto leading-relaxed mb-8">
                      {t.form.successDesc}
                    </p>

                    {/* Fast Track WhatsApp trigger with pre-filled automobile records */}
                    <div className="flex flex-col space-y-4 max-w-md mx-auto">
                      <a
                        href={getWhatsAppLaunchLink()}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#1ebd54] text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
                        id="form-success-whatsapp-button"
                      >
                        <MessageSquare className="w-5 h-5 fill-current" />
                        <span>{t.form.whatsAppFollowUp}</span>
                      </a>

                      <button
                        onClick={() => setSubmitResult(null)}
                        className="text-xs font-mono font-bold tracking-wider text-neutral-500 hover:text-[#F5C542] py-2 transition-colors uppercase outline-none"
                        id="form-reset-button"
                      >
                        Отправить еще одну заявку
                      </button>
                    </div>

                    {/* Developer Telegram Bot debug indicator logged securely for proof of operation */}
                    {submitResult.telegramDebugLog && (
                      <div className="mt-8 p-4 bg-black/40 border border-white/5 rounded-xl text-left max-w-md mx-auto">
                        <span className="text-[9px] font-mono font-bold text-[#F5C542] uppercase block tracking-wider">
                          Статус интеграции Telegram:
                        </span>
                        <code className="text-[11px] font-mono text-neutral-400 block mt-1 leading-normal break-words">
                          {submitResult.telegramDebugLog}
                        </code>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  // Active Interactive Form
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                    id="main-lead-form-fields"
                  >
                    
                    {/* Display submission errors if any happened */}
                    {submitError && (
                      <div className="p-4 bg-red-950/40 border border-red-500/20 rounded-xl flex items-start space-x-3 text-red-400 text-sm">
                        <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    {/* Field 1 & 2: Name & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col space-y-1">
                        <label htmlFor="name-input" className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                          {t.form.nameLabel} <span className="text-[#F5C542]">*</span>
                        </label>
                        <input
                          id="name-input"
                          type="text"
                          autoComplete="name"
                          placeholder="Иван"
                          {...register('name')}
                          className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5C542] focus:ring-1 focus:ring-[#F5C542] transition-colors"
                        />
                        {errors.name && (
                          <span className="text-xs text-red-400 mt-1">{errors.name.message}</span>
                        )}
                      </div>

                      <div className="flex flex-col space-y-1">
                        <label htmlFor="phone-input" className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                          {t.form.phoneLabel} <span className="text-[#F5C542]">*</span>
                        </label>
                        <input
                          id="phone-input"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+7 707 331 6782"
                          {...register('phone')}
                          onChange={(e) => {
                            e.target.value = formatPhoneNumber(e.target.value);
                          }}
                          className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5C542] focus:ring-1 focus:ring-[#F5C542] transition-colors"
                        />
                        {errors.phone && (
                          <span className="text-xs text-red-400 mt-1">{errors.phone.message}</span>
                        )}
                      </div>
                    </div>

                    {/* Field 3 & 4: Car Brand & Model */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col space-y-1">
                        <label htmlFor="carBrand-input" className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                          {t.form.brandLabel} <span className="text-[#F5C542]">*</span>
                        </label>
                        <input
                          id="carBrand-input"
                          type="text"
                          placeholder={t.form.validation.brandExample}
                          {...register('carBrand')}
                          className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5C542] focus:ring-1 focus:ring-[#F5C542] transition-colors"
                        />
                        {errors.carBrand && (
                          <span className="text-xs text-red-400 mt-1">{errors.carBrand.message}</span>
                        )}
                      </div>

                      <div className="flex flex-col space-y-1">
                        <label htmlFor="carModel-input" className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                          {t.form.modelLabel} <span className="text-[#F5C542]">*</span>
                        </label>
                        <input
                          id="carModel-input"
                          type="text"
                          placeholder={t.form.validation.modelExample}
                          {...register('carModel')}
                          className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5C542] focus:ring-1 focus:ring-[#F5C542] transition-colors"
                        />
                        {errors.carModel && (
                          <span className="text-xs text-red-400 mt-1">{errors.carModel.message}</span>
                        )}
                      </div>
                    </div>

                    {/* Field 5 & 6: Car Year & Body Style */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col space-y-1">
                        <label htmlFor="carYear-input" className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                          {t.form.yearLabel} <span className="text-[#F5C542]">*</span>
                        </label>
                        <input
                          id="carYear-input"
                          type="number"
                          placeholder="2020"
                          {...register('carYear')}
                          className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5C542] focus:ring-1 focus:ring-[#F5C542] transition-colors"
                        />
                        {errors.carYear && (
                          <span className="text-xs text-red-400 mt-1">{errors.carYear.message}</span>
                        )}
                      </div>

                      <div className="flex flex-col space-y-1">
                        <label htmlFor="bodyType-select" className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                          {t.form.bodyTypeLabel} <span className="text-[#F5C542]">*</span>
                        </label>
                        <select
                          id="bodyType-select"
                          {...register('bodyType')}
                          className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-[#F5C542] focus:ring-1 focus:ring-[#F5C542] transition-colors select-none"
                        >
                          <option value="Седан">Седан</option>
                          <option value="Хэтчбек">Хэтчбек</option>
                          <option value="Универсал">Универсал</option>
                          <option value="Кроссовер">Кроссовер</option>
                          <option value="Внедорожник">Внедорожник</option>
                          <option value="Минивэн">Минивэн</option>
                          <option value="Пикап">Пикап</option>
                          <option value="Другое">Другое</option>
                        </select>
                      </div>
                    </div>

                    {/* Field 7: Service Type Select */}
                    <div className="flex flex-col space-y-1">
                      <label htmlFor="service-select" className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                        {t.form.serviceLabel} <span className="text-[#F5C542]">*</span>
                      </label>
                      <select
                        id="service-select"
                        {...register('service')}
                        className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-[#F5C542] focus:ring-1 focus:ring-[#F5C542] transition-colors select-none"
                      >
                        <option value="Тонировка">Тонировка</option>
                        <option value="Бронепленка кузова">Бронепленка кузова</option>
                        <option value="Бронепленка фар">Бронепленка фар</option>
                        <option value="Защитная пленка пластика">Защитная пленка пластика</option>
                        <option value="Полировка фар">Полировка фар</option>
                        <option value="Установка Bi-LED">Установка Bi-LED</option>
                        <option value="Замена печки">Замена печки</option>
                        <option value="Другое">Другое</option>
                      </select>
                    </div>

                    {/* Field 8: Comment */}
                    <div className="flex flex-col space-y-1">
                      <label htmlFor="comment-textarea" className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                        {t.form.commentLabel}
                      </label>
                      <textarea
                        id="comment-textarea"
                        rows={3}
                        placeholder="Опишите пожелания"
                        {...register('comment')}
                        className="bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-neutral-600 focus:outline-none focus:border-[#F5C542] focus:ring-1 focus:ring-[#F5C542] transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#F5C542] hover:bg-[#e0b230] text-black font-bold h-14 rounded-xl flex items-center justify-center space-x-2 shadow-xl shadow-[#F5C542]/10 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed cursor-pointer"
                      id="lead-submit-button"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>{t.common.submitting}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>{t.form.submitBtn}</span>
                        </>
                      )}
                    </button>

                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Quick Connect & Call Side Panel Column - lg:col-span-5 */}
          <div className="lg:col-span-5 space-y-8" id="cta-shortcut-column">
            
            {/* Quick Consultation Call Box */}
            <div className="bg-[#1A1A1A] border border-white/5 rounded-3xl p-8 relative overflow-hidden" id="cta-direct-box-1">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-green-500/10 to-transparent pointer-events-none" />
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-[#25D366] mb-6">
                <MessageSquare className="w-6 h-6 fill-current" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Связаться в мессенджере
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                Для быстрого расчета стоимости по фото и мгновенной записи отправьте сообщение в WhatsApp. Наш мастер ответит вам прямо сейчас.
              </p>
              <a
                href="https://wa.me/77073316782"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 bg-[#25D366] hover:bg-[#1ebd54] text-white px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 shadow-lg hover:shadow-green-500/15"
                id="cta-direct-whatsapp"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Написать специалисту</span>
              </a>
            </div>

            {/* Dial Center Phone Box */}
            <div className="bg-[#1A1A1A] border border-white/5 rounded-3xl p-8 relative overflow-hidden" id="cta-direct-box-2">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#F5C542]/10 to-transparent pointer-events-none" />
              <div className="w-12 h-12 rounded-xl bg-[#F5C542]/10 flex items-center justify-center text-[#F5C542] mb-6">
                <Phone className="w-5 h-5 animate-pulse" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Позвонить в центр
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                Возникли технические вопросы о свойствах корейских пленок или Bi-LED линз? Позвоните нам на номер и получите детальный ответ эксперта.
              </p>
              <a
                href="tel:+77073316782"
                className="inline-flex items-center space-x-2 border border-[#F5C542] hover:bg-[#F5C542] text-white hover:text-black px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300"
                id="cta-direct-phone"
              >
                <Phone className="w-4 h-4" />
                <span>+7 707 331 67 82</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
