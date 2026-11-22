import React from 'react';
import type { Metadata } from 'next';
import { COMPANY_INFO } from '@/data/siteData';
import { DETAILED_SERVICES } from '@/data/servicesData';
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate';
import { CustomSoftwareVisual } from '@/components/services/visuals/CustomSoftwareVisual';

const service = DETAILED_SERVICES['custom-software'];

export const metadata: Metadata = {
  title: 'Custom Software & Enterprise Web Applications — Motive Technologies',
  description:
    'Bespoke enterprise web platforms, internal operations consoles, and secure client portals engineered around your exact workflows with zero per-user software fees.',
  keywords: service.keywords,
  alternates: {
    canonical: `${COMPANY_INFO.url}/services/custom-software`,
  },
  openGraph: {
    title: 'Custom Software & Enterprise Web Applications — Motive Technologies',
    description: service.shortDescription,
    url: `${COMPANY_INFO.url}/services/custom-software`,
    type: 'website',
  },
};

export default function CustomSoftwarePage() {
  return (
    <ServicePageTemplate
      service={service}
      VisualComponent={CustomSoftwareVisual}
    />
  );
}
