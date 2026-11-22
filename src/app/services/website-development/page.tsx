import React from 'react';
import type { Metadata } from 'next';
import { COMPANY_INFO } from '@/data/siteData';
import { DETAILED_SERVICES } from '@/data/servicesData';
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate';
import { WebsiteSpeedVisual } from '@/components/services/visuals/WebsiteSpeedVisual';

const service = DETAILED_SERVICES['website-development'];

export const metadata: Metadata = {
  title: 'High-Performance Website Development (Next.js 15 & Tailwind) — Motive Technologies',
  description:
    'Engineering high-converting corporate websites with Next.js 15, React Server Components, and Tailwind CSS. 100/100 Lighthouse performance, sub-500ms TTFB, and AEO/GEO readiness.',
  keywords: service.keywords,
  alternates: {
    canonical: `${COMPANY_INFO.url}/services/website-development`,
  },
  openGraph: {
    title: 'High-Performance Website Development — Motive Technologies',
    description: service.shortDescription,
    url: `${COMPANY_INFO.url}/services/website-development`,
    type: 'website',
  },
};

export default function WebsiteDevelopmentPage() {
  return (
    <ServicePageTemplate
      service={service}
      VisualComponent={WebsiteSpeedVisual}
    />
  );
}
