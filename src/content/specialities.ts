export interface DiagnosticCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  icon: string;
  description: string;
  tags: string[];
  tests: string[];
}

export const specialities: DiagnosticCategory[] = [
  {
    id: 'blood-tests',
    slug: 'blood-tests',
    name: 'Blood Tests',
    shortName: 'Blood Tests',
    icon: 'Droplets',
    description: 'Routine hematology, blood counts, and inflammatory markers.',
    tags: ['CBC', 'CBP', 'ESR', 'CRP', 'Blood Group', 'APTT-PTINR', 'Iron Profile'],
    tests: ['CBC', 'CBP', 'ESR', 'CRP', 'Blood Group', 'APTT-PTINR', 'Iron Profile'],
  },
  {
    id: 'diabetes-tests',
    slug: 'diabetes-tests',
    name: 'Diabetes Tests',
    shortName: 'Diabetes',
    icon: 'Activity',
    description: 'Blood sugar and glycemic control evaluations.',
    tags: ['HbA1C', 'Glucose', 'R.B.S', 'OGTT'],
    tests: ['HbA1C', 'Glucose', 'R.B.S', 'OGTT'],
  },
  {
    id: 'thyroid-tests',
    slug: 'thyroid-tests',
    name: 'Thyroid Tests',
    shortName: 'Thyroid',
    icon: 'Shield',
    description: 'Complete thyroid hormone panel assessments.',
    tags: ['Thyroid Profile', 'FT3', 'FT4', 'FTSH'],
    tests: ['Thyroid Profile', 'FT3', 'FT4', 'FTSH'],
  },
  {
    id: 'liver-tests',
    slug: 'liver-tests',
    name: 'Liver Function Tests',
    shortName: 'Liver Function',
    icon: 'Microscope',
    description: 'Hepatic enzyme and liver health panels.',
    tags: ['Liver Function', 'SGOT', 'SGPT'],
    tests: ['Liver Function', 'SGOT', 'SGPT'],
  },
  {
    id: 'kidney-tests',
    slug: 'kidney-tests',
    name: 'Kidney Function Tests',
    shortName: 'Kidney Function',
    icon: 'Stethoscope',
    description: 'Renal function and electrolyte-related screenings.',
    tags: ['Kidney Function', 'Uric Acid', 'Calcium'],
    tests: ['Kidney Function', 'Uric Acid', 'Calcium'],
  },
  {
    id: 'cardiac-tests',
    slug: 'cardiac-tests',
    name: 'Cardiac Tests',
    shortName: 'Cardiac',
    icon: 'Heart',
    description: 'Lipid and cardiac enzyme evaluations.',
    tags: ['Lipid Profile', 'CPK'],
    tests: ['Lipid Profile', 'CPK'],
  },
  {
    id: 'hormonal-tests',
    slug: 'hormonal-tests',
    name: 'Hormonal & Vitamin Tests',
    shortName: 'Hormonal',
    icon: 'Zap',
    description: 'Hormone and essential vitamin screenings.',
    tags: ['Prolactine', 'Vitamin D', 'Vitamin B12'],
    tests: ['Prolactine', 'Vitamin D', 'Vitamin B12'],
  },
  {
    id: 'other-tests',
    slug: 'other-tests',
    name: 'Other Diagnostic Tests',
    shortName: 'Other Tests',
    icon: 'Bone',
    description: 'Autoimmune, viral, and urine examinations.',
    tags: [
      'RA Factor',
      'Anti CCP',
      'Anti Streptolysino (ASO)',
      'Anti Nuclear Anti Body (ANA)',
      'Complete Urine Examination (CUE)',
      'HIV',
      'HBsAg',
      'HCV',
      'CVE',
    ],
    tests: [
      'RA Factor',
      'Anti CCP',
      'Anti Streptolysino (ASO)',
      'Anti Nuclear Anti Body (ANA)',
      'Complete Urine Examination (CUE)',
      'HIV',
      'HBsAg',
      'HCV',
      'CVE',
    ],
  },
];

export function getSpecialityBySlug(slug: string) {
  return specialities.find((s) => s.slug === slug);
}
