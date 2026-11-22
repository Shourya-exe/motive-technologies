import React from 'react';
import type { Metadata } from 'next';
import { COMPANY_INFO } from '@/data/siteData';
import { DETAILED_SERVICES } from '@/data/servicesData';
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate';
import { MobileAppVisual } from '@/components/services/visuals/MobileAppVisual';

const service = DETAILED_SERVICES['mobile-app-development'];

export const metadata: Metadata = {
  title: 'Cross-Platform Mobile App Development (Flutter & iOS/Android) — Motive Technologies',
  description:
    'Native-feel cross-platform mobile app development with Google Flutter and Dart. 60fps Impeller rendering, offline-first SQLite architectures, and complete App Store publishing.',
  keywords: service.keywords,
  alternates: {
    canonical: `${COMPANY_INFO.url}/services/mobile-app-development`,
  },
  openGraph: {
    title: 'Cross-Platform Mobile App Development — Motive Technologies',
    description: service.shortDescription,
    url: `${COMPANY_INFO.url}/services/mobile-app-development`,
    type: 'website',
  },
};

export default function MobileAppDevelopmentPage() {
  return (
    <ServicePageTemplate
      service={service}
      VisualComponent={MobileAppVisual}
    />
  );
}
