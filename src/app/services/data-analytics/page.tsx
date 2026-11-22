import React from 'react';
import type { Metadata } from 'next';
import { COMPANY_INFO } from '@/data/siteData';
import { DETAILED_SERVICES } from '@/data/servicesData';
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate';
import { DataAnalyticsVisual } from '@/components/services/visuals/DataAnalyticsVisual';

const service = DETAILED_SERVICES['data-analytics'];

export const metadata: Metadata = {
  title: 'Data & Analytics Engineering Solutions — Motive Technologies',
  description:
    'End-to-end cloud data pipelines, real-time executive dashboards, customer cohort retention modeling, and automated business intelligence with sub-second query latency.',
  keywords: service.keywords,
  alternates: {
    canonical: `${COMPANY_INFO.url}/services/data-analytics`,
  },
  openGraph: {
    title: 'Data & Analytics Engineering Solutions — Motive Technologies',
    description: service.shortDescription,
    url: `${COMPANY_INFO.url}/services/data-analytics`,
    type: 'website',
  },
};

export default function DataAnalyticsPage() {
  return (
    <ServicePageTemplate
      service={service}
      VisualComponent={DataAnalyticsVisual}
    />
  );
}
