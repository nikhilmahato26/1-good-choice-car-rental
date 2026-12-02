import { Helmet } from 'react-helmet-async';
import { BUSINESS_CONFIG } from '../config/business';
import { VEHICLES } from '../data/vehicles';

export function SeoHead() {
  const pageTitle =
    '1 Good Choice Car Rental | Self Drive Car Rental in Chandigarh, Zirakpur, Panchkula & Mohali';
  const description =
    'Self-drive car rentals across Chandigarh, Zirakpur, Panchkula and Mohali. Enquire with 1 Good Choice Car Rental for Hyundai Verna, Mahindra Scorpio N, Toyota Fortuner, Mahindra Thar, Baleno, Hyundai i20, Swift and Fronx.';
  const keywords = [
    '1 Good Choice Car Rental',
    'self-drive car rental Chandigarh',
    'self-drive car rental Zirakpur',
    'self-drive car rental Panchkula',
    'self-drive car rental Mohali',
    'Tricity self-drive cars',
    ...VEHICLES.map((v) => `${v.name} rental`),
  ].join(', ');

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BUSINESS_CONFIG.name,
    description,
    url: BUSINESS_CONFIG.canonicalUrl,
    email: BUSINESS_CONFIG.email,
    telephone: [
      BUSINESS_CONFIG.phones.primary.tel,
      BUSINESS_CONFIG.phones.secondary.tel,
    ],
    areaServed: BUSINESS_CONFIG.serviceAreas.map((city) => ({
      '@type': 'City',
      name: city,
    })),
  };

  return (
    <Helmet>
      <html lang="en" />
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={BUSINESS_CONFIG.canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={BUSINESS_CONFIG.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={BUSINESS_CONFIG.canonicalUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />

      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
}
