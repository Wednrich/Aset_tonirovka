export type Language = 'ru' | 'kz';
export type Theme = 'light' | 'dark';

export interface LeadFormData {
  name: string;
  phone: string;
  carBrand: string;
  carModel: string;
  carYear: number;
  bodyType: string;
  service: string;
  comment?: string;
}

export interface TranslationSchema {
  common: {
    title: string;
    description: string;
    city: string;
    address: string;
    phone: string;
    workHours: string;
    workHoursLabel: string;
    warranty: string;
    consultation: string;
    anyCars: string;
    materials: string;
    getConsultation: string;
    writeWhatsApp: string;
    callPhone: string;
    addressLabel: string;
    experienceLabel: string;
    experienceValue: string;
    materialsLabel: string;
    successMessage: string;
    submitting: string;
    formError: string;
    note: string;
    backToHome: string;
  };
  nav: {
    home: string;
    services: string;
    gallery: string;
    prices: string;
    reviews: string;
    contacts: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaTertiary: string;
  };
  advantages: {
    title: string;
    subtitle: string;
    expTitle: string;
    expDesc: string;
    materialsTitle: string;
    materialsDesc: string;
    warrantyTitle: string;
    warrantyDesc: string;
    scheduleTitle: string;
    scheduleDesc: string;
    allCarsTitle: string;
    allCarsDesc: string;
    consultTitle: string;
    consultDesc: string;
  };
  services: {
    title: string;
    subtitle: string;
    tintingTitle: string;
    tintingDesc: string;
    bodyArmorTitle: string;
    bodyArmorDesc: string;
    lightArmorTitle: string;
    lightArmorDesc: string;
    plasticArmorTitle: string;
    plasticArmorDesc: string;
    lightPolishingTitle: string;
    lightPolishingDesc: string;
    biledTitle: string;
    biledDesc: string;
    heaterTitle: string;
    heaterDesc: string;
    orderBtn: string;
  };
  gallery: {
    title: string;
    subtitle: string;
    all: string;
    tinting: string;
    bodyArmor: string;
    lights: string;
    biled: string;
    heater: string;
    lightboxClose: string;
  };
  prices: {
    title: string;
    subtitle: string;
    disclaimer: string;
    tinting: string;
    bodyArmor: string;
    lightsArmor: string;
    lightsPolishing: string;
    biledInstall: string;
    heaterReplace: string;
    currency: string;
  };
  warrantySec: {
    title: string;
    subtitle: string;
    tintingTitle: string;
    tintingDesc: string;
    armorTitle: string;
    armorDesc: string;
    biledTitle: string;
    biledDesc: string;
    badgeValue: string;
    badgeBiLed: string;
  };
  reviews: {
    title: string;
    subtitle: string;
  };
  form: {
    title: string;
    subtitle: string;
    nameLabel: string;
    phoneLabel: string;
    brandLabel: string;
    modelLabel: string;
    yearLabel: string;
    bodyTypeLabel: string;
    serviceLabel: string;
    commentLabel: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
    whatsAppFollowUp: string;
    validation: {
      required: string;
      phoneFormat: string;
      brandExample: string;
      modelExample: string;
      yearMin: string;
      yearMax: string;
    };
  };
  contacts: {
    title: string;
    subtitle: string;
    phoneLabel: string;
    addressLabel: string;
    scheduleLabel: string;
    socialsLabel: string;
    findUsMap: string;
  };
  footer: {
    desc: string;
    quickLinks: string;
    contacts: string;
    allRightsReserved: string;
  };
}
