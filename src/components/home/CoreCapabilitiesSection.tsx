'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Code2,
  TrendingUp,
  CheckCircle2,
  MessageSquare,
  Box,
  Gauge,
  Search,
} from 'lucide-react';
import { SERVICES } from '@/data/siteData';
import { HomeAiFlowPreview } from './HomeAiFlowPreview';
import { HomeWebPerformancePreview } from './HomeWebPerformancePreview';
import { HomeSeoCitationPreview } from './HomeSeoCitationPreview';

interface CapabilityMeta {
  id: string;
  icon: React.ElementType;
  imageSrc: string;
  imageAlt: string;
  metricBadge: string;
  metricDetail: string;
  techSpecs: string[];
  clientOutcome: string;
  keyCapabilities: string[];
  ctaText: string;
  interactiveLabel: string;
  interactiveIcon: React.ElementType;
  graphicLabel: string;
}

export const CoreCapabilitiesSection: React.FC = () => {
  const [viewModes, setViewModes] = useState<Record<string, 'interactive' | 'graphic'>>({
    'ai-automation': 'interactive',
    'web-app-development': 'interactive',
    'seo-digital-growth': 'interactive',
  });

  const toggleViewMode = (id: string, mode: 'interactive' | 'graphic') => {
    setViewModes((prev) => ({ ...prev, [id]: mode }));
  };

  const capabilitiesData: CapabilityMeta[] = [
    {
      id: 'ai-automation',
      icon: Bot,
      imageSrc: '/images/ai-agents-automation.jpg',
      imageAlt: 'Motive AI Agents and Autonomous Workflow Automation System',
      metricBadge: '< 12s Response',
      metricDetail: '24/7 Instant Lead Replies',
      techSpecs: ['AI Voice & Chat Agents', 'WhatsApp Cloud API', 'Automatic CRM Sync'],
      clientOutcome:
        'Save 20 to 40 hours every week by letting deterministic AI agents handle qualification, calendar booking, and CRM updates around the clock.',
      keyCapabilities: [
        'AI Voice & Chat Agents that qualify and book leads 24/7',
        'Official WhatsApp Business API replies and catalog flows',
        'Automatic sync across forms, CRM, Slack, and invoicing',
        'Grounded in your company docs with zero hallucination guardrails',
      ],
      ctaText: 'Explore AI Agents & Automation',
      interactiveLabel: 'Interactive Demo',
      interactiveIcon: MessageSquare,
      graphicLabel: 'Visual Overview',
    },
    {
      id: 'web-app-development',
      icon: Code2,
      imageSrc: '/images/web-engineering-platform.jpg',
      imageAlt: 'Motive High-Performance Web Engineering and Enterprise Platform Architecture',
      metricBadge: '99/100 Speed',
      metricDetail: 'Sub-Second Edge Load',
      techSpecs: ['Next.js 15 App Router', 'Client Portals & SaaS', 'Flutter Mobile Apps'],
      clientOutcome:
        'A crisp, sub-second digital platform engineered to earn instant buyer confidence and convert desktop and mobile visitors smoothly.',
      keyCapabilities: [
        'Custom, sub-second corporate websites built on Next.js 15',
        'Secure client portals, internal ops dashboards, and SaaS apps',
        'Cross-platform iOS & Android mobile apps with offline sync',
        '100% source code ownership with zero platform lock-in',
      ],
      ctaText: 'Explore Web & Mobile Engineering',
      interactiveLabel: 'Speed Benchmark',
      interactiveIcon: Gauge,
      graphicLabel: 'Visual Overview',
    },
    {
      id: 'seo-digital-growth',
      icon: TrendingUp,
      imageSrc: '/images/seo-aeo-growth.jpg',
      imageAlt: 'Motive Technical SEO and AEO Search Engine Growth System',
      metricBadge: '+142% Organic',
      metricDetail: 'Google & AI Search Citations',
      techSpecs: ['Technical SEO Audits', 'ChatGPT & Perplexity AEO', 'Structured Schema Graphs'],
      clientOutcome:
        'Rank at the top of Google and earn direct citations in ChatGPT and Perplexity—building compounding inbound demand without relying solely on ads.',
      keyCapabilities: [
        'Full technical audit fixing crawl, speed, and indexing gaps',
        'Answer Engine Optimization for ChatGPT, Perplexity & AI Overviews',
        'High-intent commercial keyword architecture & landing pages',
        'Verified JSON-LD entity graphs search engines trust',
      ],
      ctaText: 'Explore SEO, AEO & Growth',
      interactiveLabel: 'Citation Preview',
      interactiveIcon: Search,
      graphicLabel: 'Visual Overview',
    },
  ];

  const renderInteractiveComponent = (id: string) => {
    switch (id) {
      case 'ai-automation':
        return <HomeAiFlowPreview />;
      case 'web-app-development':
        return <HomeWebPerformancePreview />;
      case 'seo-digital-growth':
        return <HomeSeoCitationPreview />;
      default:
        return null;
    }
  };

  return (
    <section
      className="section-defer py-20 sm:py-24 lg:py-32 bg-[#F6F6F8] border-b border-motive-border"
      id="capabilities"
    >
      <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-motive-border">
          <div className="lg:col-span-8 space-y-3">
            <p className="font-mono text-xs font-semibold tracking-wider text-motive-grey">
              What We Build &middot; Three Core Capabilities
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-motive-black leading-[1.06] text-balance">
              Three core capabilities.{' '}
              <span className="text-motive-red">One unified technology partner.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pl-6">
            <p className="text-sm sm:text-base text-motive-grey leading-relaxed">
              We engineer autonomous AI workflows, sub-second web platforms, and compounding organic search visibility designed to work together as one growth engine.
            </p>
          </div>
        </div>

        {/* Capability Rows */}
        <div className="divide-y divide-motive-border">
          {SERVICES.map((service, idx) => {
            const meta = capabilitiesData.find((c) => c.id === service.id) || capabilitiesData[0];
            const isEven = idx % 2 === 1;
            const currentMode = viewModes[service.id] || 'interactive';
            const InteractiveIcon = meta.interactiveIcon;

            return (
              <div key={service.id} className="py-16 lg:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Narrative Column */}
                  <div className={`lg:col-span-5 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex items-center gap-2.5 text-xs font-mono text-zinc-500">
                      <span className="font-bold text-motive-red">0{idx + 1}.</span>
                      <span className="font-semibold text-zinc-700">{service.category}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="tabular-nums text-zinc-600">{meta.metricBadge}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-motive-black tracking-tight leading-snug">
                      {service.title}
                    </h3>

                    <p className="text-base text-zinc-600 leading-relaxed">
                      {service.shortDescription}
                    </p>

                    {/* Clean Impact Surface (No thick left accent border) */}
                    <div className="p-4 bg-white rounded-xl border border-motive-border space-y-1">
                      <p className="text-[11px] font-mono font-semibold text-motive-red">
                        Proven Business Impact &middot; {meta.metricDetail}
                      </p>
                      <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-medium">
                        {meta.clientOutcome}
                      </p>
                    </div>

                    {/* Deliverables List */}
                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold text-zinc-500">
                        Core deliverables:
                      </p>
                      <ul className="grid grid-cols-1 gap-2">
                        {meta.keyCapabilities.map((cap, cIdx) => (
                          <li
                            key={cIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-800 font-medium leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-motive-red shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-3 bg-motive-black text-white hover:bg-motive-red text-xs font-semibold rounded-lg transition-colors shadow-sm group/btn"
                      >
                        <span>{meta.ctaText}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>

                  {/* Visual Workbench Column (7 cols for richer visual canvas) */}
                  <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="space-y-3">
                      {/* Clean Segmented View Switcher */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-zinc-600">
                          Interactive Product Preview
                        </span>

                        <div className="inline-flex items-center gap-1 p-1 bg-white rounded-lg border border-motive-border text-xs shadow-xs">
                          <button
                            type="button"
                            onClick={() => toggleViewMode(service.id, 'interactive')}
                            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                              currentMode === 'interactive'
                                ? 'bg-motive-black text-white font-semibold'
                                : 'text-zinc-600 hover:text-black'
                            }`}
                          >
                            <InteractiveIcon className="w-3.5 h-3.5 shrink-0" />
                            <span>{meta.interactiveLabel}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleViewMode(service.id, 'graphic')}
                            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                              currentMode === 'graphic'
                                ? 'bg-motive-black text-white font-semibold'
                                : 'text-zinc-600 hover:text-black'
                            }`}
                          >
                            <Box className="w-3.5 h-3.5 shrink-0" />
                            <span>{meta.graphicLabel}</span>
                          </button>
                        </div>
                      </div>

                      {/* Content Stage */}
                      {currentMode === 'interactive' ? (
                        renderInteractiveComponent(service.id)
                      ) : (
                        <div className="relative h-[520px] w-full rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl bg-zinc-950 flex flex-col justify-between">
                          <div className="relative flex-1 w-full overflow-hidden bg-zinc-900">
                            <Image
                              src={meta.imageSrc}
                              alt={meta.imageAlt}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 760px"
                              quality={80}
                              className="object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />
                            <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-wrap items-end justify-between gap-3 text-white">
                              <div>
                                <p className="text-xs font-mono text-emerald-400 font-semibold">
                                  {meta.metricBadge} &middot; {meta.metricDetail}
                                </p>
                                <p className="text-lg font-bold text-white mt-0.5">
                                  {service.title}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="px-5 py-3.5 bg-[#0D0F14] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400 shrink-0">
                            <span>{meta.techSpecs.join(' · ')}</span>
                            <span className="text-zinc-300">Production Architecture</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
