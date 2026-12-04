import { Helmet } from 'react-helmet-async';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Doctors } from '@/components/sections/Doctors';
import { Packages } from '@/components/sections/Packages';
import { WhyChoose } from '@/components/sections/WhyChoose';
import { Contact } from '@/components/sections/Contact';
import { siteConfig } from '@/content/site.config';

export function HomePage() {
  return (
    <>
      <Helmet>
        <title>{siteConfig.name} | {siteConfig.tagline}</title>
        <meta name="description" content={siteConfig.description} />
        <link rel="canonical" href={siteConfig.seo.siteUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteConfig.seo.siteUrl} />
        <meta property="og:title" content={`${siteConfig.name} | ${siteConfig.tagline}`} />
        <meta property="og:description" content={siteConfig.description} />
        <meta property="og:image" content={`${siteConfig.seo.siteUrl}/logo.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'MedicalBusiness',
          name: siteConfig.name,
          url: siteConfig.seo.siteUrl,
          telephone: siteConfig.contact.phone,
          logo: `${siteConfig.seo.siteUrl}/logo.png`,
          address: {
            '@type': 'PostalAddress',
            streetAddress: siteConfig.contact.address.street,
            addressLocality: siteConfig.contact.address.city,
            addressRegion: siteConfig.contact.address.state,
            addressCountry: siteConfig.contact.address.country,
          },
        })}</script>
      </Helmet>

      <Hero />
      <About />
      <Doctors />
      <Packages />
      <WhyChoose />
      <Contact />
    </>
  );
}
