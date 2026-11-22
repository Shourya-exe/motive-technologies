import React from 'react';
import type { Metadata } from 'next';
import { COMPANY_INFO } from '@/data/siteData';
import { DETAILED_SERVICES } from '@/data/servicesData';
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate';
import { AiAgentSwarmVisual } from '@/components/services/visuals/AiAgentSwarmVisual';

const service = DETAILED_SERVICES['ai-agents'];

export const metadata: Metadata = {
  title: 'AI Agent Development & Autonomous Systems — Motive Technologies',
  description:
    'Engineering production-grade autonomous AI agents, multi-agent swarms, tool-calling LLMs, LangGraph workflows, and pgvector RAG systems with 100% IP ownership.',
  keywords: service.keywords,
  alternates: {
    canonical: `${COMPANY_INFO.url}/services/ai-agents`,
  },
  openGraph: {
    title: 'AI Agent Development & Autonomous Systems — Motive Technologies',
    description: service.shortDescription,
    url: `${COMPANY_INFO.url}/services/ai-agents`,
    type: 'website',
  },
};

export default function AiAgentsPage() {
  return (
    <ServicePageTemplate
      service={service}
      VisualComponent={AiAgentSwarmVisual}
    />
  );
}
