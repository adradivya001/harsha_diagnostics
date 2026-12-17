import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useInView, useReducedMotion } from '@/hooks';
import aboutImg from '@/assets/hero/about-screening.jpg';

const EASE = [0.22, 1, 0.36, 1] as const;

export function About() {
  const [ref, inView] = useInView<HTMLElement>();
  const reducedMotion = useReducedMotion();

  return (
    <section id="about" className="section" aria-labelledby="about-heading" style={{ background: 'var(--bg-alt)' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(2rem, 4vw, 3.5rem)',
            alignItems: 'center',
          }}
        >
          {/* Left Visual Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ position: 'relative' }}
          >
            <div
              style={{
                borderRadius: 28,
                overflow: 'hidden',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-lg)',
                background: 'var(--bg-alt)',
                position: 'relative',
              }}
            >
              <img
                src={aboutImg}
                alt="Harsha Diagnostics Preventive Health Screening Consultation"
                style={{ width: '100%', height: 'clamp(280px, 34vw, 400px)', objectFit: 'cover', objectPosition: 'center 30%', display: 'block' }}
              />
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
          >
            <div className="section-label">About Us</div>
            <h2
              id="about-heading"
              style={{
                fontFamily: 'Fraunces, Georgia, serif',
                fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                color: 'var(--text)',
                marginBottom: '1.25rem',
              }}
            >
              Harsha Diagnostics – Reliable Testing for Better Health
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, color: 'var(--text-muted)', lineHeight: 1.75, fontSize: '0.95rem' }}>
              <p style={{ margin: 0 }}>
                Harsha Diagnostics provides diagnostic laboratory testing and preventive health screening services in Anantapur. We offer a range of diagnostic test packages designed to help individuals and families monitor their health and make informed decisions about their wellbeing.
              </p>
              <p style={{ margin: 0 }}>
                Our test profiles cover various health screening needs, including blood tests, diabetes, thyroid, liver and kidney function, cardiac health, arthritis, and women&apos;s health.
              </p>
              <p style={{ margin: 0 }}>
                We aim to make diagnostic testing accessible and convenient through clearly listed test packages and transparent pricing.
              </p>
              <p style={{ margin: 0 }}>
                At Harsha Diagnostics, we believe that accurate testing and timely health screening play an important role in better healthcare.
              </p>
            </div>

            <Link to="/tests" className="btn btn-primary" style={{ width: 'fit-content', marginTop: 24 }}>
              <span>Explore Test Packages</span>
              <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
