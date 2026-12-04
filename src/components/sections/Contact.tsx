import { MapPin, Phone, Clock, Building2, MessageCircle, Navigation, CheckCircle2 } from 'lucide-react';
import { useInView, useReducedMotion } from '@/hooks';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;
const MAPS_URL =
  'https://maps.google.com/?q=Venkateswara+Swami+arch+80+Feet+Rd+Drivers+Colony+Anantapur+515001';
const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Venkateswara+Swami+arch+80+Feet+Rd+Drivers+Colony+Anantapur+515001&output=embed';

export function Contact() {
  const [ref, inView] = useInView<HTMLElement>();
  const reducedMotion = useReducedMotion();

  return (
    <section id="contact" ref={ref} className="section" aria-labelledby="contact-heading" style={{ background: 'var(--bg-alt)' }}>
      <div className="container">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>Location &amp; Contact</div>
          <h2
            id="contact-heading"
            style={{
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: 'var(--text)',
            }}
          >
            Visit Harsha Diagnostics
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 24,
            alignItems: 'stretch',
          }}
        >
          {/* Left Column: Address, Hours, Call/WhatsApp */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Address Card */}
            <div
              style={{
                background: 'white',
                borderRadius: 24,
                padding: 24,
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-md)',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div
                style={{
                  background: 'var(--primary-bg)',
                  border: '1px solid var(--primary-border)',
                  borderRadius: 16,
                  padding: '12px 16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '0.875rem', color: 'var(--text)' }}>
                  <Building2 size={16} color="var(--primary)" />
                  <span>Anantapur, Andhra Pradesh</span>
                </div>
                <p style={{ margin: '6px 0 0', fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  Shares a multi-tenant building with gynecologist Dr. R. Swetha (MBBS, MS).
                </p>
              </div>

              <div>
                <h3 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>
                  Harsha Diagnostics
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                  Venkateswara Swami arch, MIG bus stand, 26/3, 80 Feet Rd, opposite to Housing board, Drivers Colony, Anantapur, Andhra Pradesh 515001
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 6 }}>
                  <strong>Landmark:</strong> Opposite to Housing board, Drivers Colony
                </p>
              </div>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ width: 'fit-content' }}
              >
                <Navigation size={15} />
                <span>Open in Google Maps</span>
              </a>
            </div>

            {/* Operating Hours Card */}
            <div
              style={{
                background: 'white',
                borderRadius: 24,
                padding: 24,
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: 'var(--primary-bg)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Clock size={20} />
              </div>
              <div>
                <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: 4 }}>
                  Operating Hours
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6, margin: 0 }}>
                  Mon – Sat: 6:00 AM – 9:00 PM
                  <br />
                  Sunday: 6:30 AM – 5:30 PM
                </p>
              </div>
            </div>

            {/* Bottom Call Button */}
            <a
              href="tel:+919398820185"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: '14px 18px',
                borderRadius: 14,
                background: 'white',
                border: '1px solid var(--border)',
                color: 'var(--text)',
                fontWeight: 700,
                fontSize: '0.9rem',
                textDecoration: 'none',
                boxShadow: 'var(--shadow-sm)',
                width: '100%',
              }}
            >
              <Phone size={16} color="var(--primary)" />
              <span>Call Lab: +91 93988 20185</span>
            </a>
          </div>

          {/* Right Column: Interactive Map Card */}
          <div
            style={{
              background: 'white',
              borderRadius: 24,
              padding: 24,
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--primary)' }}>
                  Interactive Map
                </div>
                <h3 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)', margin: '2px 0 0' }}>
                  Anantapur, Andhra Pradesh
                </h3>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open in Google Maps"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background: 'var(--primary-bg)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MapPin size={18} />
              </a>
            </div>

            <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)', height: 280 }}>
              <iframe
                title="Harsha Diagnostics Location Map"
                src={MAPS_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 10, background: 'var(--bg-alt)', border: '1px solid var(--border)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <CheckCircle2 size={14} color="var(--primary)" />
                <span>Drivers Colony, 80 Feet Rd</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 10, background: 'var(--bg-alt)', border: '1px solid var(--border)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <CheckCircle2 size={14} color="var(--primary)" />
                <span>Near MIG Bus Stand</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)' }}>Enquire at Harsha Diagnostics</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>+91 93988 20185</div>
              </div>
              <a
                href="tel:+919398820185"
                className="btn btn-primary"
              >
                <Phone size={15} />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
