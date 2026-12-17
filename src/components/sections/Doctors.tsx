import { motion } from 'framer-motion';
import { Stethoscope, FlaskConical } from 'lucide-react';
import { useInView, useReducedMotion } from '@/hooks';

const EASE = [0.22, 1, 0.36, 1] as const;

const GBP_TESTS = [
  'CBC',
  'CRP',
  'LFT',
  'RFT',
  'Blood Grouping',
  'HIV',
  'HBsAg',
  'HCV',
  'Urine Routine',
  'Urine Culture',
  'HbA1C',
  'FBS & PPBS',
  'Thyroid Profile',
  'Lipid Profile',
  'Cholesterol',
  'Electrolytes',
  'Vit-B, B12',
  'Vit-D',
  'Malaria',
  'Dengue',
  'Typhoid',
  'Chikungunya',
];

export function Doctors() {
  const [ref, inView] = useInView<HTMLElement>();
  const reducedMotion = useReducedMotion();

  return (
    <section id="doctor" className="section" aria-labelledby="doctor-heading" style={{ background: 'var(--primary-bg)' }}>
      <div className="container">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          style={{ textAlign: 'center', marginBottom: 'clamp(1.75rem, 3vw, 2.75rem)' }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>Harsha Diagnostics Centre</div>
          <h2
            id="doctor-heading"
            style={{
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: 'var(--text)',
            }}
          >
            Dr. Harsha
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 24,
            alignItems: 'stretch',
          }}
        >
          {/* Left: Dr. Harsha Name Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            whileHover={reducedMotion ? {} : { y: -4 }}
            transition={{ duration: 0.5, delay: 0.06, ease: 'easeOut' }}
            style={{
              background: 'white',
              borderRadius: 24,
              padding: 32,
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: 'var(--primary-bg)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
              }}
            >
              <Stethoscope size={28} />
            </div>
            <h3 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>
              Dr. Harsha
            </h3>
            <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--primary)', marginBottom: 8 }}>
              Harsha Diagnostics Centre
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
              Venkateswara Swami arch, Housing board colony, Anantapur, Andhra Pradesh 515001
            </p>
          </motion.div>

          {/* Right: Diagnostic Services & Tests Available */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            whileHover={reducedMotion ? {} : { y: -4 }}
            transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' }}
            style={{
              background: 'white',
              borderRadius: 24,
              padding: 32,
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <FlaskConical size={20} color="var(--primary)" />
              <h3 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)', margin: 0 }}>
                Diagnostic Tests &amp; Screening Available
              </h3>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
              Harsha Diagnostics Centre offers a wide range of routine and specialized laboratory investigations, including:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {GBP_TESTS.map((test) => (
                <span
                  key={test}
                  style={{
                    display: 'inline-block',
                    padding: '5px 11px',
                    borderRadius: 999,
                    background: 'var(--primary-bg)',
                    border: '1px solid var(--primary-border)',
                    color: 'var(--primary)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                  }}
                >
                  {test}
                </span>
              ))}
              <span
                style={{
                  display: 'inline-block',
                  padding: '5px 11px',
                  borderRadius: 999,
                  background: 'var(--bg-alt)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                }}
              >
                &amp; More
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
