import React from 'react';
import type { Metadata } from 'next';
import { COMPANY_INFO } from '@/data/siteData';
import { DETAILED_SERVICES } from '@/data/servicesData';
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate';
import { CrmPipelineVisual } from '@/components/services/visuals/CrmPipelineVisual';

const service = DETAILED_SERVICES['crm-development'];

export const metadata: Metadata = {
  title: 'Custom CRM Development & Pipeline Automation — Motive Technologies',
  description:
    'Custom CRM engineering with drag-and-drop Kanban deal pipelines, official Meta WhatsApp Cloud API integration, and automated follow-ups with zero recurring per-user fees.',
  keywords: service.keywords,
  alternates: {
    canonical: `${COMPANY_INFO.url}/services/crm-development`,
  },
  openGraph: {
    title: 'Custom CRM Development & Pipeline Automation — Motive Technologies',
    description: service.shortDescription,
    url: `${COMPANY_INFO.url}/services/crm-development`,
    type: 'website',
  },
};

export default function CrmDevelopmentPage() {
  return (
    <ServicePageTemplate
      service={service}
      VisualComponent={CrmPipelineVisual}
    />
  );
}
