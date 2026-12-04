// ============================================================
// HARSHA DIAGNOSTICS — Site Configuration
// All content lives here. Components never hardcode data.
// ============================================================

export const siteConfig = {
  name: 'Harsha Diagnostics',
  shortName: 'Harsha Diagnostics',
  tagline: 'Reliable Diagnostic & Pathology Testing.',
  logoTagline: 'Diagnostic & Pathology Center',
  description:
    'Harsha Diagnostic Center provides reliable diagnostic testing, preventive health checkup profiles, and patient-focused pathology services.',

  contact: {
    phone: '+919398820185',
    phoneDisplay: '+91 93988 20185',
    whatsapp: '919398820185',
    email: 'info@harshadiagnostics.com', // TODO_CONFIRM: Replace with verified email if available
    address: {
      street: 'Venkateswara Swami arch, MIG bus stand, 26/3, 80 Feet Rd',
      landmark: 'Opposite to Housing board, Drivers Colony',
      city: 'Anantapur',
      state: 'Andhra Pradesh',
      country: 'India',
      postalCode: '515001',
    },
    hours: {
      weekdays: 'Mon – Sat: 6:00 AM – 9:00 PM',
      sunday: 'Sunday: 6:30 AM – 5:30 PM',
    },
    coLocatedClinic: 'Shares a multi-tenant building with gynecologist Dr. R. Swetha (MBBS, MS).',
    mapQuery: 'Venkateswara+Swami+arch+MIG+bus+stand+80+Feet+Rd+Drivers+Colony+Anantapur+Andhra+Pradesh+515001',
    googleMapsUrl: 'https://maps.google.com/?q=Venkateswara+Swami+arch+80+Feet+Rd+Drivers+Colony+Anantapur+515001',
  },

  features: {
    showEmergency: false,
    showDiagnostics: true,
    showInsurance: false,
    showOpenHours: true,
    showSecondPhone: false,
    showEmail: true,
    showBlog: false,
    showFAQ: true,
    showMap: true,
  },

  legal: {
    privacyPolicy: '/privacy',
    termsOfService: '/terms',
    copyrightYear: 2026,
    websiteBy: '',
  },

  seo: {
    siteUrl: 'https://harshadiagnostics.com', // TODO_CONFIRM domain
    ogImage: '/logo.png',
    twitterHandle: '',
  },
} as const;

export type SiteConfig = typeof siteConfig;
