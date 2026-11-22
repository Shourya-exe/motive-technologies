import React from 'react';
import type { Metadata } from 'next';
import { COMPANY_INFO } from '@/data/siteData';
import { DETAILED_SERVICES } from '@/data/servicesData';
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate';
import { DataScienceVisual } from '@/components/services/visuals/DataScienceVisual';

const service = DETAILED_SERVICES['data-science'];

export const metadata: Metadata = {
  title: 'Data Science & Custom Machine Learning Engineering — Motive Technologies',
  description:
    'Custom statistical modeling, predictive demand forecasting, customer churn prediction, and production MLOps FastAPI endpoints with sub-100ms inference.',
  keywords: service.keywords,
  alternates: {
    canonical: `${COMPANY_INFO.url}/services/data-science`,
  },
  openGraph: {
    title: 'Data Science & Custom Machine Learning Engineering — Motive Technologies',
    description: service.shortDescription,
    url: `${COMPANY_INFO.url}/services/data-science`,
    type: 'website',
  },
};

export default function DataSciencePage() {
  return (
    <ServicePageTemplate
      service={service}
      VisualComponent={DataScienceVisual}
    />
  );
}
