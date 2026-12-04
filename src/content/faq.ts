export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: 'How do I book a diagnostic package at Harsha Diagnostics?',
    answer:
      'You can click "Enquire Now" on any package card to send a prefilled WhatsApp enquiry, or use the enquiry form on this page.',
  },
  {
    question: 'Do I need to fast before my blood test or health profile?',
    answer:
      'Some tests such as Lipid Profile, Glucose, or OGTT may require 8–12 hours of fasting. Please confirm preparation instructions with our team when booking.',
  },
  {
    question: 'What diagnostic packages are currently available?',
    answer:
      'We offer five core profiles: Senior Citizen Male & Female Profile (₹2,500), Alcohol Profile (₹1,499), Cardiac Profile (₹1,199), Complete Arthritis (₹2,500), and Womens Gynic Profile (₹2,199).',
  },
  {
    question: 'Can I enquire about individual tests instead of a full package?',
    answer:
      'Yes. You can browse our diagnostic test categories and contact us via phone or WhatsApp to enquire about individual tests.',
  },
];
