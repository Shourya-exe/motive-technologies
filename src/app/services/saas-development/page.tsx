import React from 'react';
import type { Metadata } from 'next';
import { COMPANY_INFO } from '@/data/siteData';
import { DETAILED_SERVICES } from '@/data/servicesData';
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate';
import { SaaSSandboxVisual } from '@/components/services/visuals/SaaSSandboxVisual';

const service = DETAILED_SERVICES['saas-development'];

export const metadata: Metadata = {
  title: 'SaaS Product Development & Cloud Engineering — Motive Technologies',
  description:
    'Engineering production-grade multi-tenant SaaS platforms with Next.js 15, PostgreSQL row-level security, Stripe subscription billing, and sub-second page performance.',
  keywords: service.keywords,
  alternates: {
    canonical: `${COMPANY_INFO.url}/services/saas-development`,
  },
  openGraph: {
    title: 'SaaS Product Development & Cloud Engineering — Motive Technologies',
    description: service.shortDescription,
    url: `${COMPANY_INFO.url}/services/saas-development`,
    type: 'website',
  },
};

export default function SaasDevelopmentPage() {
  return (
    <ServicePageTemplate
      service={service}
      VisualComponent={SaaSSandboxVisual}
    />
  );
}
