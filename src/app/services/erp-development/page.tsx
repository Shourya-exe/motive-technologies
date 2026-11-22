import React from 'react';
import type { Metadata } from 'next';
import { COMPANY_INFO } from '@/data/siteData';
import { DETAILED_SERVICES } from '@/data/servicesData';
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate';
import { ErpOperationsVisual } from '@/components/services/visuals/ErpOperationsVisual';

const service = DETAILED_SERVICES['erp-development'];

export const metadata: Metadata = {
  title: 'Custom ERP Development & Operations Software — Motive Technologies',
  description:
    'Tailored enterprise resource planning software synchronizing multi-warehouse inventory, barcode tracking, automated GST invoicing, and procurement in one modern platform.',
  keywords: service.keywords,
  alternates: {
    canonical: `${COMPANY_INFO.url}/services/erp-development`,
  },
  openGraph: {
    title: 'Custom ERP Development & Operations Software — Motive Technologies',
    description: service.shortDescription,
    url: `${COMPANY_INFO.url}/services/erp-development`,
    type: 'website',
  },
};

export default function ErpDevelopmentPage() {
  return (
    <ServicePageTemplate
      service={service}
      VisualComponent={ErpOperationsVisual}
    />
  );
}
