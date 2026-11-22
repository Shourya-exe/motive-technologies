import React from 'react';
import type { Metadata } from 'next';
import { COMPANY_INFO } from '@/data/siteData';
import { DETAILED_SERVICES } from '@/data/servicesData';
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate';
import { CloudDevOpsVisual } from '@/components/services/visuals/CloudDevOpsVisual';

const service = DETAILED_SERVICES['cloud-devops'];

export const metadata: Metadata = {
  title: 'Cloud Infrastructure & DevOps Engineering — Motive Technologies',
  description:
    'Resilient cloud architecture on AWS and Vercel with Terraform Infrastructure as Code, Docker containerization, automated CI/CD pipelines, and 99.99% uptime SLAs.',
  keywords: service.keywords,
  alternates: {
    canonical: `${COMPANY_INFO.url}/services/cloud-devops`,
  },
  openGraph: {
    title: 'Cloud Infrastructure & DevOps Engineering — Motive Technologies',
    description: service.shortDescription,
    url: `${COMPANY_INFO.url}/services/cloud-devops`,
    type: 'website',
  },
};

export default function CloudDevOpsPage() {
  return (
    <ServicePageTemplate
      service={service}
      VisualComponent={CloudDevOpsVisual}
    />
  );
}
