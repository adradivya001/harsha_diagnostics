import { motion } from 'framer-motion';
import { FlaskConical, ClipboardCheck, HeartHandshake, PhoneCall, Home, Clock } from 'lucide-react';
import { useInView, useReducedMotion } from '@/hooks';

const EASE = [0.22, 1, 0.36, 1] as const;

const REASONS = [
  {
    title: 'Diagnostic Test Packages',
    description: 'Curated preventive health profiles with clear, upfront pricing.',
    icon: FlaskConical,
  },
  {
    title: 'Convenient Test Selection',
    description: 'View all included tests in each package before enquiring.',
    icon: ClipboardCheck,
  },
  {
    title: 'Patient-Focused Service',
    description: 'Supportive guidance for test preparation and package selection.',
    icon: HeartHandshake,
  },
  {
    title: 'Contact for Test Enquiries',
    description: 'Direct phone and WhatsApp enquiry support for your convenience.',
    icon: PhoneCall,
  },
  {
    title: 'Free Home Sample Collection',
    description: 'Enjoy convenient diagnostic sample collection at your doorstep without visiting the laboratory.',
    icon: Home,
    ctaLabel: 'Book Home Collection',
  },
  {
    title: 'Early Morning Sugar Collection',
    description: 'Sugar sample collection starts at 6:30 AM.',
    icon: Clock,
  },
];

export function WhyChoose() {
  const [ref, inView] = useInView<HTMLElement>();
  const reducedMotion = useReducedMotion();

  return (
    <section id="facilities" className="section" aria-labelledby="why-heading" style={{ background: 'var(--primary-bg)' }}>
      <div className="container">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>Facilities</div>
          <h2
            id="why-heading"
            style={{
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: 'var(--text)',
            }}
          >
            Diagnostic Facilities &amp; Services
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                whileHover={reducedMotion ? {} : { y: -4 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: 'easeOut' }}
                style={{
                  background: 'white',
                  borderRadius: 20,
                  padding: 24,
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: 'var(--bg)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 16,
                  }}
                >
                  <Icon size={22} />
                </div>
                <h3 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '1.125rem', fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.65 }}>
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
