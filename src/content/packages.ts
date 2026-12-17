import { siteConfig } from './site.config';

export interface DiagnosticPackage {
  id: string;
  name: string;
  price: number;
  priceDisplay: string;
  mrpDisplay?: string;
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
    id: 'complete-arthritis',
    name: 'Arthritis Profile',
    price: 2850,
    priceDisplay: '₹2,850',
    description:
      'Specialized autoimmune and inflammatory panel for evaluating joint pain, rheumatoid markers, uric acid, and vitamin D status.',
    iconName: 'Bone',
    tests: [
      'Rheumatoid Factor (RA Factor)',
      'Erythrocyte Sedimentation Rate (ESR)',
      'Anti Streptolysin O (ASO)',
      'C-Reactive Protein (CRP)',
      'Anti CCP',
      'Uric Acid',
      'Vitamin D - 25 OH',
    ],
  },
  {
    id: 'diabetic-endocrine-profile',
    name: 'Diabetic and Endocrine Profile',
    price: 1650,
    priceDisplay: '₹1,650',
    description:
      'Comprehensive screening covering blood sugar, HbA1c, thyroid, liver, kidney, lipid, urine, and complete blood count parameters.',
    iconName: 'Activity',
    tests: [
      'Fasting Blood Sugar (FBS)',
      'Post Prandial Blood Sugar (PPBS)',
      'HbA1c',
      'Estimated Average Glucose (eAG)',
      'T3',
      'T4',
      'TSH',
      'Bilirubin Total',
      'Bilirubin Direct',
      'Bilirubin Indirect',
      'SGOT (AST)',
      'SGPT (ALT)',
      'Urea',
      'Creatinine',
      'Uric Acid',
      'Total Cholesterol',
      'Triglycerides',
      'Calcium',
      'Fasting Urine Sugar (FUS)',
      'Post Prandial Urine Sugar (PPUS)',
      'Fasting Urine Protein',
      'Post Prandial Urine Protein',
      'Hemoglobin',
      'RBC Count',
      'HCT / PCV',
      'MCV',
      'MCH',
      'MCHC',
      'RDW-CV',
      'RDW-SD',
      'Total WBC',
      'Neutrophils',
      'Lymphocytes',
      'Monocytes',
      'Eosinophils',
      'Basophils',
      'Platelet Count',
      'MPV',
      'PCT',
      'P-LCR',
      'P-LCC',
      'PDW-SD',
      'PDW-CV',
    ],
  },
];
