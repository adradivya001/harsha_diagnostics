export interface DiagnosticTestInfo {
  id: string;
  name: string;
  fullName: string;
  category: string;
  description: string;
  needsConfirmation?: boolean;
}

const TESTS_LIST: DiagnosticTestInfo[] = [
  // A. Blood and General Health Tests
  {
    id: 'cbc',
    name: 'CBC',
    fullName: 'Complete Blood Count / Complete Blood Picture',
    category: 'Blood and General Health',
    description:
      'Evaluates red blood cells, white blood cells, haemoglobin and platelets to provide an overview of blood health.',
  },
  {
    id: 'cbp',
    name: 'CBP',
    fullName: 'Complete Blood Count / Complete Blood Picture',
    category: 'Blood and General Health',
    description:
      'Evaluates red blood cells, white blood cells, haemoglobin and platelets to provide an overview of blood health.',
  },
  {
    id: 'esr',
    name: 'ESR',
    fullName: 'Erythrocyte Sedimentation Rate',
    category: 'Blood and General Health',
    description:
      'Measures how quickly red blood cells settle in a test tube. It can help identify inflammation when interpreted with other findings.',
  },
  {
    id: 'crp',
    name: 'CRP',
    fullName: 'C-Reactive Protein',
    category: 'Blood and General Health',
    description:
      'Measures a protein that increases during inflammation. It may help doctors assess inflammatory conditions or infections.',
  },
  {
    id: 'vitamin-d',
    name: 'Vitamin D',
    fullName: 'Vitamin D Test',
    category: 'Blood and General Health',
    description:
      'Measures vitamin D levels in the blood, helping assess vitamin D status and its role in bone health.',
  },
  {
    id: 'vitamin-b12',
    name: 'Vitamin B12',
    fullName: 'Vitamin B12 Test',
    category: 'Blood and General Health',
    description:
      'Checks vitamin B12 levels, which are important for healthy red blood cells and normal nerve function.',
  },
  {
    id: 'iron-profile',
    name: 'Iron Profile',
    fullName: 'Iron Profile Test',
    category: 'Blood and General Health',
    description:
      'Evaluates iron-related measurements in the blood to help assess iron deficiency and other iron-related conditions.',
  },
  {
    id: 'calcium',
    name: 'Calcium',
    fullName: 'Blood Calcium Test',
    category: 'Blood and General Health',
    description:
      'Measures calcium levels in the blood, which are important for bones, muscles and nerve function.',
  },
  {
    id: 'blood-group',
    name: 'Blood Group',
    fullName: 'ABO and Rh Blood Group',
    category: 'Blood and General Health',
    description:
      "Identifies a person's ABO blood group and Rh factor, useful for blood transfusion and pregnancy-related care.",
  },

  // B. Diabetes and Glucose Tests
  {
    id: 'glucose',
    name: 'Glucose',
    fullName: 'Blood Glucose Test',
    category: 'Diabetes and Glucose',
    description:
      'Measures the amount of glucose in the blood to help assess blood sugar levels.',
  },
  {
    id: 'rbs',
    name: 'R.B.S',
    fullName: 'Random Blood Sugar',
    category: 'Diabetes and Glucose',
    description:
      'Measures blood glucose at any time of the day, without requiring a specific fasting period.',
  },
  {
    id: 'hba1c',
    name: 'HbA1C',
    fullName: 'Glycated Haemoglobin',
    category: 'Diabetes and Glucose',
    description:
      'Provides an estimate of average blood glucose over approximately the previous two to three months.',
  },
  {
    id: 'ogtt',
    name: 'OGTT',
    fullName: 'Oral Glucose Tolerance Test',
    category: 'Diabetes and Glucose',
    description:
      'Measures how the body processes glucose after a glucose drink. It is commonly used to assess glucose tolerance.',
  },

  // C. Liver and Kidney Function Tests
  {
    id: 'liver-function',
    name: 'Liver Function',
    fullName: 'Liver Function Tests (LFT)',
    category: 'Liver and Kidney Function',
    description:
      'Evaluates selected enzymes, proteins and other blood markers that help assess liver health and function.',
  },
  {
    id: 'sgot',
    name: 'SGOT',
    fullName: 'Aspartate Aminotransferase (AST)',
    category: 'Liver and Kidney Function',
    description:
      'Measures an enzyme found in the liver, heart and muscles. Abnormal levels may indicate tissue injury.',
  },
  {
    id: 'sgpt',
    name: 'SGPT',
    fullName: 'Alanine Aminotransferase (ALT)',
    category: 'Liver and Kidney Function',
    description:
      'Measures an enzyme found mainly in the liver. It helps doctors assess possible liver cell injury.',
  },
  {
    id: 'kidney-function',
    name: 'Kidney Function',
    fullName: 'Kidney Function Tests (KFT)',
    category: 'Liver and Kidney Function',
    description:
      'Checks selected blood markers, such as creatinine and urea, to help assess how the kidneys are functioning.',
  },
  {
    id: 'uric-acid',
    name: 'Uric Acid',
    fullName: 'Serum Uric Acid',
    category: 'Liver and Kidney Function',
    description:
      'Measures uric acid levels in the blood. It may help assess gout and certain kidney-related conditions.',
  },

  // D. Heart and Lipid Tests
  {
    id: 'lipid-profile',
    name: 'Lipid Profile',
    fullName: 'Cholesterol and Lipid Profile',
    category: 'Heart and Lipid',
    description:
      'Measures cholesterol and triglyceride levels to help assess cardiovascular risk.',
  },
  {
    id: 'cpk',
    name: 'CPK',
    fullName: 'Creatine Phosphokinase (CK)',
    category: 'Heart and Lipid',
    description:
      'Measures an enzyme found in muscles and other tissues. It may help investigate muscle injury or certain muscle-related conditions.',
  },

  // E. Thyroid and Hormone Tests
  {
    id: 'thyroid',
    name: 'Thyroid',
    fullName: 'Thyroid Function Tests',
    category: 'Thyroid and Hormone',
    description:
      'Evaluates thyroid hormone levels to help assess whether the thyroid gland is functioning normally.',
  },
  {
    id: 'thyroid-profile',
    name: 'Thyroid Profile',
    fullName: 'Thyroid Function Tests',
    category: 'Thyroid and Hormone',
    description:
      'Evaluates thyroid hormone levels to help assess whether the thyroid gland is functioning normally.',
  },
  {
    id: 'ft3',
    name: 'FT3',
    fullName: 'Free Triiodothyronine',
    category: 'Thyroid and Hormone',
    description:
      'Measures the free form of the T3 thyroid hormone, which helps regulate metabolism.',
  },
  {
    id: 'ft4',
    name: 'FT4',
    fullName: 'Free Thyroxine',
    category: 'Thyroid and Hormone',
    description:
      'Measures the free form of the T4 thyroid hormone, helping assess thyroid function.',
  },
  {
    id: 'ftsh',
    name: 'FTSH',
    fullName: 'FTSH (Pending Hospital Confirmation)',
    category: 'Thyroid and Hormone',
    description:
      'Listed on the hospital service board as FTSH. Please contact the laboratory for confirmation of the exact test.',
    needsConfirmation: true,
  },
  {
    id: 'prolactine',
    name: 'Prolactine',
    fullName: 'Prolactin Test',
    category: 'Thyroid and Hormone',
    description:
      'Measures prolactin, a hormone involved in breast milk production and several reproductive functions.',
  },

  // F. Arthritis and Autoimmune Tests
  {
    id: 'ra-factor',
    name: 'RA Factor',
    fullName: 'Rheumatoid Factor',
    category: 'Arthritis and Autoimmune',
    description:
      'Measures rheumatoid factor antibodies, which may be present in rheumatoid arthritis and some other conditions.',
  },
  {
    id: 'anti-ccp',
    name: 'Anti CCP',
    fullName: 'Anti-Cyclic Citrullinated Peptide Antibody',
    category: 'Arthritis and Autoimmune',
    description:
      'Detects antibodies that can help doctors assess rheumatoid arthritis, particularly when considered with symptoms and other tests.',
  },
  {
    id: 'ana',
    name: 'Anti Nuclear Anti Body (ANA)',
    fullName: 'Antinuclear Antibody Test',
    category: 'Arthritis and Autoimmune',
    description:
      "Checks for antibodies that react with components of the body's own cells. It may help investigate certain autoimmune conditions.",
  },
  {
    id: 'aso',
    name: 'Anti Streptolysino (ASO)',
    fullName: 'Antistreptolysin O Test',
    category: 'Arthritis and Autoimmune',
    description:
      'Measures antibodies produced after certain streptococcal infections. It may help assess a recent or previous infection.',
  },

  // G. Infection Screening Tests
  {
    id: 'hbsag',
    name: 'HBsAg',
    fullName: 'Hepatitis B Surface Antigen',
    category: 'Infection Screening',
    description:
      'Screens for the presence of hepatitis B surface antigen, which may indicate a current hepatitis B infection.',
  },
  {
    id: 'hcv',
    name: 'HCV',
    fullName: 'Hepatitis C Screening',
    category: 'Infection Screening',
    description:
      'Used to screen for hepatitis C infection. Please confirm with the laboratory whether an antibody test or another HCV method is performed.',
    needsConfirmation: true,
  },
  {
    id: 'hiv',
    name: 'HIV',
    fullName: 'HIV Screening Test',
    category: 'Infection Screening',
    description:
      'Screens for HIV infection. The specific test type and interpretation depend on the laboratory method used.',
  },

  // H. Coagulation and Urine Tests
  {
    id: 'aptt-ptinr',
    name: 'APTT-PTINR',
    fullName: 'Blood Coagulation Profile',
    category: 'Coagulation and Urine',
    description:
      'Evaluates how long blood takes to clot using selected clotting tests. It may be used to assess bleeding or clotting disorders and monitor certain medications.',
    needsConfirmation: true,
  },
  {
    id: 'complete-urine-examination',
    name: 'Complete Urine Examination',
    fullName: 'Urine Routine Examination',
    category: 'Coagulation and Urine',
    description:
      'Examines urine characteristics and selected chemical and microscopic findings to help assess urinary and kidney-related conditions.',
  },
  {
    id: 'cue',
    name: 'CUE',
    fullName: 'Urine Routine Examination',
    category: 'Coagulation and Urine',
    description:
      'Examines urine characteristics and selected chemical and microscopic findings to help assess urinary and kidney-related conditions.',
  },

  // I. Pending Hospital Confirmation
  {
    id: 'cve',
    name: 'CVE',
    fullName: 'CVE (Pending Hospital Confirmation)',
    category: 'Pending Confirmation',
    description:
      'Listed on the hospital service board as CVE. Please contact the laboratory for confirmation of the exact test.',
    needsConfirmation: true,
  },

  // J. Diabetic and Endocrine Profile Parameters
  {
    id: 'fbs',
    name: 'Fasting Blood Sugar (FBS)',
    fullName: 'Fasting Blood Sugar (FBS)',
    category: 'Diabetes and Glucose',
    description:
      'Measures blood glucose levels after fasting, helping screen for and monitor diabetes.',
  },
  {
    id: 'ppbs',
    name: 'Post Prandial Blood Sugar (PPBS)',
    fullName: 'Post Prandial Blood Sugar (PPBS)',
    category: 'Diabetes and Glucose',
    description:
      'Measures blood glucose levels after a meal to understand how the body processes sugar after eating.',
  },
  {
    id: 'eag',
    name: 'Estimated Average Glucose (eAG)',
    fullName: 'Estimated Average Glucose (eAG)',
    category: 'Diabetes and Glucose',
    description:
      'Converts HbA1c results into an estimated average blood glucose value for easier understanding.',
  },
  {
    id: 't3',
    name: 'T3',
    fullName: 'Triiodothyronine',
    category: 'Thyroid and Hormone',
    description:
      'Measures the T3 thyroid hormone, which helps regulate metabolism, energy use and other body functions.',
  },
  {
    id: 't4',
    name: 'T4',
    fullName: 'Thyroxine',
    category: 'Thyroid and Hormone',
    description:
      'Measures the T4 thyroid hormone, which plays an important role in regulating metabolism and growth.',
  },
  {
    id: 'tsh',
    name: 'TSH',
    fullName: 'Thyroid Stimulating Hormone',
    category: 'Thyroid and Hormone',
    description:
      'Measures the hormone that regulates thyroid activity and helps assess thyroid function.',
  },
  {
    id: 'bilirubin-total',
    name: 'Bilirubin Total',
    fullName: 'Bilirubin Total',
    category: 'Liver Function',
    description:
      'Measures the total bilirubin level in the blood and helps assess liver function and bilirubin processing.',
  },
  {
    id: 'bilirubin-direct',
    name: 'Bilirubin Direct',
    fullName: 'Bilirubin Direct',
    category: 'Liver Function',
    description:
      'Measures direct bilirubin, which is processed by the liver and helps evaluate liver and bile flow conditions.',
  },
  {
    id: 'bilirubin-indirect',
    name: 'Bilirubin Indirect',
    fullName: 'Bilirubin Indirect',
    category: 'Liver Function',
    description:
      'Measures indirect bilirubin, which is produced during the breakdown of red blood cells.',
  },
  {
    id: 'sgot-ast',
    name: 'SGOT (AST)',
    fullName: 'Aspartate Aminotransferase',
    category: 'Liver Function',
    description:
      'Measures an enzyme found in the liver, heart and muscles. Abnormal levels may indicate tissue or liver damage.',
  },
  {
    id: 'sgpt-alt',
    name: 'SGPT (ALT)',
    fullName: 'Alanine Aminotransferase',
    category: 'Liver Function',
    description:
      'Measures an enzyme primarily found in the liver and helps assess possible liver cell damage.',
  },
  {
    id: 'urea',
    name: 'Urea',
    fullName: 'Blood Urea',
    category: 'Kidney Function',
    description:
      'Measures urea levels in the blood and helps evaluate kidney function and protein waste removal.',
  },
  {
    id: 'creatinine',
    name: 'Creatinine',
    fullName: 'Serum Creatinine',
    category: 'Kidney Function',
    description:
      'Measures creatinine levels in the blood and helps assess how effectively the kidneys filter waste.',
  },
  {
    id: 'total-cholesterol',
    name: 'Total Cholesterol',
    fullName: 'Total Cholesterol',
    category: 'Lipid Profile',
    description:
      'Measures the total amount of cholesterol in the blood and helps assess cardiovascular health.',
  },
  {
    id: 'triglycerides',
    name: 'Triglycerides',
    fullName: 'Serum Triglycerides',
    category: 'Lipid Profile',
    description:
      'Measures triglyceride levels in the blood. Elevated levels may contribute to cardiovascular risk.',
  },
  {
    id: 'fus',
    name: 'Fasting Urine Sugar (FUS)',
    fullName: 'Fasting Urine Sugar (FUS)',
    category: 'Coagulation and Urine',
    description:
      'Checks for the presence of glucose in a fasting urine sample and may help identify abnormal glucose levels.',
  },
  {
    id: 'ppus',
    name: 'Post Prandial Urine Sugar (PPUS)',
    fullName: 'Post Prandial Urine Sugar (PPUS)',
    category: 'Coagulation and Urine',
    description:
      'Checks for glucose in a urine sample collected after a meal.',
  },
  {
    id: 'fasting-urine-protein',
    name: 'Fasting Urine Protein',
    fullName: 'Fasting Urine Protein',
    category: 'Coagulation and Urine',
    description:
      'Checks for protein in a fasting urine sample. Protein in urine may indicate a kidney-related concern and may require further evaluation.',
  },
  {
    id: 'pp-urine-protein',
    name: 'Post Prandial Urine Protein',
    fullName: 'Post Prandial Urine Protein',
    category: 'Coagulation and Urine',
    description:
      'Checks for protein in a urine sample collected after a meal.',
  },
  {
    id: 'hemoglobin',
    name: 'Hemoglobin',
    fullName: 'Hemoglobin',
    category: 'Blood and General Health',
    description:
      'Measures the oxygen-carrying protein in red blood cells.',
  },
  {
    id: 'rbc-count',
    name: 'RBC Count',
    fullName: 'Red Blood Cell Count',
    category: 'Blood and General Health',
    description:
      'Measures the number of red blood cells.',
  },
  {
    id: 'hct-pcv',
    name: 'HCT / PCV',
    fullName: 'Hematocrit / Packed Cell Volume',
    category: 'Blood and General Health',
    description:
      'Measures the proportion of blood volume occupied by red blood cells.',
  },
  {
    id: 'mcv',
    name: 'MCV',
    fullName: 'Mean Corpuscular Volume',
    category: 'Blood and General Health',
    description:
      'Measures the average size of red blood cells.',
  },
  {
    id: 'mch',
    name: 'MCH',
    fullName: 'Mean Corpuscular Hemoglobin',
    category: 'Blood and General Health',
    description:
      'Measures the average amount of hemoglobin in each red blood cell.',
  },
  {
    id: 'mchc',
    name: 'MCHC',
    fullName: 'Mean Corpuscular Hemoglobin Concentration',
    category: 'Blood and General Health',
    description:
      'Measures the average concentration of hemoglobin in red blood cells.',
  },
  {
    id: 'rdw-cv',
    name: 'RDW-CV',
    fullName: 'Red Cell Distribution Width – CV',
    category: 'Blood and General Health',
    description:
      'Measures variation in red blood cell size.',
  },
  {
    id: 'rdw-sd',
    name: 'RDW-SD',
    fullName: 'Red Cell Distribution Width – SD',
    category: 'Blood and General Health',
    description:
      'Measures the distribution of red blood cell sizes.',
  },
  {
    id: 'total-wbc',
    name: 'Total WBC',
    fullName: 'Total White Blood Cell Count',
    category: 'Blood and General Health',
    description:
      'Measures the total number of white blood cells.',
  },
  {
    id: 'neutrophils',
    name: 'Neutrophils',
    fullName: 'Neutrophils',
    category: 'Blood and General Health',
    description:
      'A type of white blood cell involved in fighting infections.',
  },
  {
    id: 'lymphocytes',
    name: 'Lymphocytes',
    fullName: 'Lymphocytes',
    category: 'Blood and General Health',
    description:
      'White blood cells that support immune defence.',
  },
  {
    id: 'monocytes',
    name: 'Monocytes',
    fullName: 'Monocytes',
    category: 'Blood and General Health',
    description:
      'White blood cells that help remove germs and damaged cells.',
  },
  {
    id: 'eosinophils',
    name: 'Eosinophils',
    fullName: 'Eosinophils',
    category: 'Blood and General Health',
    description:
      'White blood cells involved in allergic responses and parasite defence.',
  },
  {
    id: 'basophils',
    name: 'Basophils',
    fullName: 'Basophils',
    category: 'Blood and General Health',
    description:
      'White blood cells involved in allergic and inflammatory responses.',
  },
  {
    id: 'platelet-count',
    name: 'Platelet Count',
    fullName: 'Platelet Count',
    category: 'Blood and General Health',
    description:
      'Measures the number of platelets involved in blood clotting.',
  },
  {
    id: 'mpv',
    name: 'MPV',
    fullName: 'Mean Platelet Volume',
    category: 'Blood and General Health',
    description:
      'Measures the average size of platelets.',
  },
  {
    id: 'pct',
    name: 'PCT',
    fullName: 'Plateletcrit',
    category: 'Blood and General Health',
    description:
      'Measures the proportion of blood volume occupied by platelets.',
  },
  {
    id: 'p-lcr',
    name: 'P-LCR',
    fullName: 'Platelet Large Cell Ratio',
    category: 'Blood and General Health',
    description:
      'Measures the proportion of larger platelets.',
  },
  {
    id: 'p-lcc',
    name: 'P-LCC',
    fullName: 'Platelet Large Cell Count',
    category: 'Blood and General Health',
    description:
      'Measures the number of large platelets.',
  },
  {
    id: 'pdw-sd',
    name: 'PDW-SD',
    fullName: 'Platelet Distribution Width – SD',
    category: 'Blood and General Health',
    description:
      'Measures variation in platelet size.',
  },
  {
    id: 'pdw-cv',
    name: 'PDW-CV',
    fullName: 'Platelet Distribution Width – CV',
    category: 'Blood and General Health',
    description:
      'Measures platelet size distribution variation.',
  },

  // K. Arthritis Profile Parameters
  {
    id: 'arthritis-ra-factor',
    name: 'Rheumatoid Factor (RA Factor)',
    fullName: 'Rheumatoid Factor (RA Factor)',
    category: 'Arthritis and Autoimmune',
    description:
      'Measures rheumatoid factor antibodies, which may be present in rheumatoid arthritis and other conditions.',
  },
  {
    id: 'arthritis-esr',
    name: 'Erythrocyte Sedimentation Rate (ESR)',
    fullName: 'Erythrocyte Sedimentation Rate (ESR)',
    category: 'Arthritis and Autoimmune',
    description:
      'Measures how quickly red blood cells settle in a test tube and helps assess inflammation.',
  },
  {
    id: 'arthritis-aso',
    name: 'Anti Streptolysin O (ASO)',
    fullName: 'Anti Streptolysin O (ASO)',
    category: 'Arthritis and Autoimmune',
    description:
      'Measures antibodies produced after certain streptococcal infections.',
  },
  {
    id: 'arthritis-crp',
    name: 'C-Reactive Protein (CRP)',
    fullName: 'C-Reactive Protein (CRP)',
    category: 'Arthritis and Autoimmune',
    description:
      'Measures a protein that increases during inflammation and helps assess inflammatory conditions.',
  },
  {
    id: 'arthritis-anti-ccp',
    name: 'Anti CCP',
    fullName: 'Anti-Cyclic Citrullinated Peptide Antibody',
    category: 'Arthritis and Autoimmune',
    description:
      'Detects antibodies that can help doctors assess rheumatoid arthritis.',
  },
  {
    id: 'arthritis-uric-acid',
    name: 'Uric Acid',
    fullName: 'Serum Uric Acid',
    category: 'Arthritis and Autoimmune',
    description:
      'Measures uric acid levels in the blood and helps assess conditions associated with elevated uric acid.',
  },
  {
    id: 'vitamin-d-25-oh',
    name: 'Vitamin D - 25 OH',
    fullName: '25-Hydroxy Vitamin D',
    category: 'Vitamins and Minerals',
    description:
      'Measures 25-hydroxy Vitamin D levels to assess Vitamin D status.',
  },
];

const TEST_MAP = new Map<string, DiagnosticTestInfo>(
  TESTS_LIST.map((t) => [t.name.toLowerCase(), t])
);

export function getTestInfo(testName: string): DiagnosticTestInfo | undefined {
  return TEST_MAP.get(testName.toLowerCase());
}

export const MEDICAL_DISCLAIMER =
  'Test descriptions are provided for general information only. Test results should be interpreted by a qualified healthcare professional in conjunction with clinical findings. Please contact the laboratory for test preparation and sample collection instructions.';
