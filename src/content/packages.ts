import { siteConfig } from './site.config';

export interface DiagnosticPackage {
  id: string;
  name: string;
  price: number;
  priceDisplay: string;
  description: string;
  iconName: 'Users' | 'ShieldAlert' | 'HeartPulse' | 'Bone' | 'Activity';
  tests: string[];
}

export function getWhatsAppPackageUrl(packageName: string, priceDisplay: string): string {
  const message = encodeURIComponent(
    `Hello Harsha Diagnostics, I would like to enquire about the ${packageName} (${priceDisplay}).`
  );
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${message}`;
}

export const diagnosticPackages: DiagnosticPackage[] = [
  {
    id: 'senior-citizen-profile',
    name: 'Senior Citizen Male & Female Profile',
    price: 2500,
    priceDisplay: '₹2,500',
    description:
      'Comprehensive preventive health screening covering vitamins, organ function, thyroid, iron, diabetes, and joint markers for senior citizens.',
    iconName: 'Users',
    tests: [
      'Vitamin D',
      'Vitamin B12',
      'CBP',
      'Liver Function',
      'Kidney Function',
      'Lipid Profile',
      'Thyroid',
      'Iron Profile',
      'RA Factor',
      'ESR',
      'HbA1C',
      'Calcium',
      'CVE',
    ],
  },
  {
    id: 'alcohol-profile',
    name: 'Alcohol Profile',
    price: 1499,
    priceDisplay: '₹1,499',
    description:
      'Targeted diagnostic panel to evaluate liver, kidney, blood counts, lipid levels, coagulation, and infection markers.',
    iconName: 'ShieldAlert',
    tests: [
      'CBC',
      'CRP',
      'Kidney Function',
      'Liver Function',
      'Lipid Profile',
      'APTT-PTINR',
      'R.B.S',
      'HBsAg',
    ],
  },
  {
    id: 'cardiac-profile',
    name: 'Cardiac Profile',
    price: 1199,
    priceDisplay: '₹1,199',
    description:
      'Essential cardiac risk and metabolic screening including lipid profile, cardiac enzymes, blood counts, and glucose.',
    iconName: 'HeartPulse',
    tests: [
      'Lipid Profile',
      'SGOT',
      'SGPT',
      'CBC',
      'ESR',
      'CPK',
      'Glucose',
    ],
  },
  {
    id: 'complete-arthritis',
    name: 'Complete Arthritis',
    price: 2500,
    priceDisplay: '₹2,500',
    description:
      'Specialized autoimmune and inflammatory panel for evaluating joint pain, rheumatoid markers, uric acid, and urine examination.',
    iconName: 'Bone',
    tests: [
      'CRP',
      'Anti CCP',
      'Uric Acid',
      'Anti Streptolysino (ASO)',
      'RA Factor',
      'Anti Nuclear Anti Body (ANA)',
      'Complete Urine Examination',
    ],
  },
  {
    id: 'womens-gynic-profile',
    name: 'Womens Gynic Profile',
    price: 2199,
    priceDisplay: '₹2,199',
    description:
      "Comprehensive women's health and gynecological screening covering thyroid, hormones, diabetes, organ function, and viral markers.",
    iconName: 'Activity',
    tests: [
      'HbA1C',
      'OGTT',
      'Thyroid Profile',
      'Kidney Function',
      'Liver Function',
      'Calcium',
      'Glucose',
      'Prolactine',
      'FT3',
      'FT4',
      'FTSH',
      'HIV',
      'HBsAg',
      'HCV',
      'Blood Group',
      'CUE',
    ],
  },
];
