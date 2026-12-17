import { Helmet } from 'react-helmet-async';
import { About } from '@/components/sections/About';
import { Doctors } from '@/components/sections/Doctors';
import { Packages } from '@/components/sections/Packages';
import { WhyChoose } from '@/components/sections/WhyChoose';
import { Contact } from '@/components/sections/Contact';
import { siteConfig } from '@/content/site.config';

export function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us | {siteConfig.name}</title>
        <meta name="description" content={siteConfig.description} />
      </Helmet>
      <div style={{ paddingTop: 72 }}>
        <About />
      </div>
    </>
  );
}

export function DoctorRoutePage() {
  return (
    <>
      <Helmet>
        <title>Doctor | {siteConfig.name}</title>
        <meta name="description" content="Co-located gynecologist Dr. R. Swetha (MBBS, MS) at Harsha Diagnostics, Anantapur." />
      </Helmet>
      <div style={{ paddingTop: 72 }}>
        <Doctors />
      </div>
    </>
  );
}

export function TestsPage() {
  return (
    <>
      <Helmet>
        <title>Diagnostic Health Packages | {siteConfig.name}</title>
        <meta name="description" content="Explore diagnostic test packages at Harsha Diagnostics with transparent pricing and included test lists." />
      </Helmet>
      <div style={{ paddingTop: 72 }}>
        <Packages />
      </div>
    </>
  );
}

export function FacilitiesPage() {
  return (
    <>
      <Helmet>
        <title>Facilities &amp; Services | {siteConfig.name}</title>
        <meta name="description" content="Diagnostic facilities and patient-focused laboratory services at Harsha Diagnostics." />
      </Helmet>
      <div style={{ paddingTop: 72 }}>
        <WhyChoose />
      </div>
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact Us | {siteConfig.name}</title>
        <meta name="description" content="Visit Harsha Diagnostics at Venkateswara Swami arch, Housing board colony, Anantapur, Andhra Pradesh 515001 or call +91 93988 20185." />
      </Helmet>
      <div style={{ paddingTop: 72 }}>
        <Contact />
      </div>
    </>
  );
}
