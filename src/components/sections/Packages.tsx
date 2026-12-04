import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  ShieldAlert,
  HeartPulse,
  Bone,
  Activity,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  MessageCircle,
  Info,
  X,
  Phone,
} from 'lucide-react';
import {
  diagnosticPackages,
  DiagnosticPackage,
  getWhatsAppPackageUrl,
} from '@/content/packages';
import { getTestInfo, MEDICAL_DISCLAIMER } from '@/content/tests';

const ICON_MAP = {
  Users,
  ShieldAlert,
  HeartPulse,
  Bone,
  Activity,
};

function PackageCard({
  pkg,
  index,
  onSelect,
}: {
  pkg: DiagnosticPackage;
  index: number;
  onSelect: (pkg: DiagnosticPackage) => void;
}) {
  const Icon = ICON_MAP[pkg.iconName];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      onClick={() => onSelect(pkg)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(pkg);
        }
      }}
      style={{
        background: 'white',
        borderRadius: 24,
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-md)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        cursor: 'pointer',
      }}
    >
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: 'var(--primary-bg)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Icon size={24} />
          </div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '4px 12px',
              borderRadius: 999,
              fontSize: '0.75rem',
              fontWeight: 700,
              background: 'var(--primary-bg)',
              color: 'var(--primary)',
              border: '1px solid var(--primary-border)',
            }}
          >
            {pkg.tests.length} Tests Included
          </span>
        </div>

        <div>
          <h3 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '1.15rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.3 }}>
            {pkg.name}
          </h3>
          <div style={{ marginTop: 8, fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>
            {pkg.priceDisplay}
          </div>
        </div>

        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{pkg.description}</p>

        <div style={{ paddingTop: 12, borderTop: '1px solid var(--border)' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {pkg.tests.slice(0, 4).map((test) => (
              <li key={test} style={{ fontSize: '0.875rem', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                <span>{test}</span>
              </li>
            ))}
          </ul>

          {pkg.tests.length > 4 && (
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8, fontWeight: 500 }}>
              + {pkg.tests.length - 4} more tests included
            </p>
          )}

          <div
            style={{
              marginTop: 12,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--primary)',
            }}
          >
            <span>View All Tests</span>
            <ChevronDown size={16} />
          </div>
        </div>
      </div>

      <div style={{ padding: '0 24px 24px' }}>
        <a
          href={getWhatsAppPackageUrl(pkg.name, pkg.priceDisplay)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center' }}
        >
          <MessageCircle size={16} />
          <span>Enquire Now</span>
        </a>
      </div>
    </motion.div>
  );
}

export function Packages() {
  const [selectedPkg, setSelectedPkg] = useState<DiagnosticPackage | null>(null);

  return (
    <section id="packages" className="section" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>Preventive Health Profiles</div>
          <h2
            style={{
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: 'var(--text)',
            }}
          >
            Diagnostic Health Packages
          </h2>
          <p style={{ marginTop: 12, color: 'var(--text-muted)', fontSize: '1rem', maxWidth: 640, margin: '12px auto 0' }}>
            Click any package card to view all included tests and test details.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 24,
            alignItems: 'stretch',
          }}
        >
          {diagnosticPackages.map((pkg, idx) => (
            <PackageCard key={pkg.id} pkg={pkg} index={idx} onSelect={setSelectedPkg} />
          ))}
        </div>

        <p style={{ marginTop: 36, maxWidth: 780, margin: '36px auto 0', textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
          {MEDICAL_DISCLAIMER}
        </p>
      </div>

      {/* Package Tests Popup Modal */}
      <AnimatePresence>
        {selectedPkg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPkg(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1000,
              background: 'rgba(15, 23, 42, 0.55)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 16,
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: 'white',
                borderRadius: 24,
                maxWidth: 680,
                width: '100%',
                maxHeight: '85vh',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                boxShadow: '0 24px 64px rgba(15, 23, 42, 0.22)',
                border: '1px solid var(--border)',
              }}
            >
              {/* Modal Header */}
              <div
                style={{
                  padding: '20px 24px',
                  borderBottom: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 16,
                  background: 'var(--primary-bg)',
                }}
              >
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {selectedPkg.tests.length} Tests Included
                  </span>
                  <h3 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text)', margin: '4px 0 0' }}>
                    {selectedPkg.name} — {selectedPkg.priceDisplay}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPkg(null)}
                  aria-label="Close popup"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    border: '1px solid var(--border)',
                    background: 'white',
                    color: 'var(--text)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Body */}
              <div style={{ padding: 24, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: '0 0 8px', lineHeight: 1.6 }}>
                  {selectedPkg.description}
                </p>
                {selectedPkg.tests.map((test) => {
                  const info = getTestInfo(test);
                  return (
                    <div
                      key={test}
                      style={{
                        padding: 14,
                        borderRadius: 14,
                        background: 'var(--bg-alt)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)' }}>
                        <CheckCircle2 size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                        <span>{test}</span>
                        {info && info.fullName !== test && (
                          <span style={{ fontWeight: 500, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            — {info.fullName}
                          </span>
                        )}
                      </div>
                      {info && (
                        <p style={{ margin: '6px 0 0 24px', fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                          {info.description}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Modal Footer */}
              <div
                style={{
                  padding: '16px 24px',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 12,
                  background: 'white',
                }}
              >
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Please contact the laboratory for test preparation instructions.
                </span>
                <a href="tel:+919398820185" className="btn btn-primary">
                  <Phone size={15} />
                  <span>Call +91 93988 20185</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
