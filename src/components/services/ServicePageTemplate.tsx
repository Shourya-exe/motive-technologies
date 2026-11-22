'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  ArrowUpRight, 
  CheckCircle2, 
  ChevronDown, 
  Sparkles, 
  Phone, 
  MessageCircle, 
  ShieldCheck, 
  Layers, 
  Cpu, 
  Terminal, 
  Zap 
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/siteData';
import { ServiceDetail } from '@/data/servicesData';
import { DirectAnswerBlock } from '@/components/common/DirectAnswerBlock';

interface ServicePageTemplateProps {
  service: ServiceDetail;
  VisualComponent: React.ComponentType;
}

export const ServicePageTemplate: React.FC<ServicePageTemplateProps> = ({
  service,
  VisualComponent,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  // Structured Data Schema Graph
  const serviceSchemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${COMPANY_INFO.url}/services/${service.slug}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: COMPANY_INFO.url,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Capabilities & Services',
            item: `${COMPANY_INFO.url}/services`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.title,
            item: `${COMPANY_INFO.url}/services/${service.slug}`,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${COMPANY_INFO.url}/services/${service.slug}#service`,
        name: service.title,
        serviceType: service.category,
        provider: {
          '@type': 'Organization',
          '@id': `${COMPANY_INFO.url}/#organization`,
          name: COMPANY_INFO.name,
        },
        description: service.shortDescription,
        url: `${COMPANY_INFO.url}/services/${service.slug}`,
        areaServed: [
          { '@type': 'Country', name: 'India' },
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'United Kingdom' },
          { '@type': 'Country', name: 'United Arab Emirates' },
          { '@type': 'Country', name: 'Canada' },
          { '@type': 'Country', name: 'Australia' },
          { '@type': 'Country', name: 'Singapore' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.title} Offerings`,
          itemListElement: service.capabilities.map((cap) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: cap.title,
              description: cap.description,
            },
          })),
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${COMPANY_INFO.url}/services/${service.slug}#howto`,
        name: `How Motive Technologies Implements ${service.title}`,
        description: `Our disciplined engineering and delivery process for ${service.title}.`,
        step: service.workflows.map((wf) => ({
          '@type': 'HowToStep',
          position: parseInt(wf.step, 10),
          name: wf.title,
          text: wf.detail,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${COMPANY_INFO.url}/services/${service.slug}#faq`,
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-white">
      {/* Schema.org Graph */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchemaGraph) }}
      />

      {/* Hero Header */}
      <section className="pt-14 pb-20 bg-motive-dark text-white border-b border-motive-darkborder relative overflow-hidden">
        <div className="absolute inset-0 grid-bg-dark opacity-30 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="mb-6 flex items-center gap-2 text-xs font-mono text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-zinc-600">/</span>
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <span className="text-zinc-600">/</span>
            <span className="text-motive-red font-semibold truncate max-w-xs sm:max-w-md">
              {service.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Headlines & CTA */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded">
                <span className="w-2 h-2 rounded-full bg-motive-red animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-300">
                  {service.categoryLabel}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                {service.headline.split(' ').slice(0, -2).join(' ')}{' '}
                <span className="text-motive-red">
                  {service.headline.split(' ').slice(-2).join(' ')}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-normal">
                {service.subheadline}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-motive-red text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-motive-red-hover transition-colors shadow-lg shadow-red-900/20"
                >
                  <span>Schedule Discovery Call</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-zinc-900 border border-zinc-800 text-white text-xs font-mono rounded hover:bg-zinc-800 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Instant WhatsApp Chat</span>
                </a>
              </div>

              {/* Trust Metric Strip */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-zinc-800/80">
                {service.metrics.map((m, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <span className="font-mono text-lg sm:text-xl font-bold text-white block">
                      {m.value}
                    </span>
                    <span className="text-[11px] text-zinc-400 font-mono block leading-tight">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Interactive Visual Showcase */}
            <div className="lg:col-span-6">
              <VisualComponent />
            </div>
          </div>
        </div>
      </section>

      {/* Executive Briefing / Architecture Overview (Minimal & Clean) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <DirectAnswerBlock
          question={service.directAnswer.question}
          directAnswer={service.directAnswer.answer}
          keyTakeaways={service.directAnswer.takeaways}
          ctaUrl="/contact"
          ctaText="Initiate Technical Discovery"
        />
      </section>

      {/* Operational Challenges We Solve (Problem vs Solution) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-motive-border">
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-motive-red" />
            <span className="font-mono text-xs uppercase tracking-widest text-motive-grey font-bold">
              OPERATIONAL FRICTION VS ARCHITECTURE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-motive-black tracking-tight">
            The Challenges We Eliminate for Your Team
          </h2>
          <p className="text-motive-grey text-base">
            We identify the hidden bottlenecks, technical friction, and operational delays holding your organization back, replacing them with resilient engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {service.challenges.map((c, idx) => (
            <div
              key={idx}
              className="bg-white border border-motive-border rounded-xl p-6 sm:p-7 shadow-subtle hover:border-zinc-400 hover:shadow-premium transition-all duration-200 space-y-4"
            >
              <div className="space-y-1.5 pb-3 border-b border-zinc-100">
                <span className="font-mono text-[11px] uppercase tracking-wider text-red-600 font-bold block">
                  THE CHALLENGE
                </span>
                <h3 className="text-lg font-bold text-motive-black">
                  {c.problem}
                </h3>
              </div>
              <div className="space-y-1.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-600 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  OUR ENGINEERING SOLUTION
                </span>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {c.solution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Full Spectrum Capabilities Grid */}
      <section className="py-20 bg-motive-offwhite/50 border-b border-motive-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14 space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-motive-red" />
              <span className="font-mono text-xs uppercase tracking-widest text-motive-grey font-bold">
                FULL SPECTRUM CAPABILITIES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-motive-black tracking-tight">
              Production Capabilities &amp; Deliverables
            </h2>
            <p className="text-motive-grey text-base">
              Every system is engineered from clean primitives with deterministic logic, type-safe APIs, and complete intellectual property transfer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="bg-white border border-motive-border rounded-xl p-6 shadow-subtle hover:border-zinc-400 hover:shadow-premium transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-zinc-100 text-zinc-700 font-semibold border border-zinc-200">
                      {cap.badge}
                    </span>
                    <span className="font-mono text-xs text-motive-red font-bold">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-motive-black">
                    {cap.title}
                  </h3>

                  <p className="text-xs text-motive-grey leading-relaxed">
                    {cap.description}
                  </p>
                </div>

                {/* Key Deliverables Bullet Points */}
                <div className="mt-5 pt-4 border-t border-zinc-100 space-y-1.5">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block font-semibold">
                    Core Deliverables:
                  </span>
                  {cap.deliverables.map((del, dIdx) => (
                    <div
                      key={dIdx}
                      className="flex items-center gap-1.5 text-xs text-zinc-700 font-medium"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Process / Workflow */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-motive-border">
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-motive-red" />
            <span className="font-mono text-xs uppercase tracking-widest text-motive-grey font-bold">
              EXECUTION BLUEPRINT
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-motive-black tracking-tight">
            Disciplined 4-Step Engineering Workflow
          </h2>
          <p className="text-motive-grey text-base">
            From initial requirements blueprinting to production launch and continuous telemetry, our process eliminates surprises and guarantees delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.workflows.map((wf) => (
            <div
              key={wf.step}
              className="bg-white border border-motive-border rounded-xl p-6 shadow-subtle space-y-3 relative"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-extrabold text-motive-red">
                  {wf.step}
                </span>
                <span className="w-2 h-2 rounded-full bg-zinc-200" />
              </div>
              <h3 className="text-base font-bold text-motive-black">
                {wf.title}
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                {wf.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Stack & Architecture Grid */}
      <section className="py-20 bg-motive-offwhite/50 border-b border-motive-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-motive-red" />
              <span className="font-mono text-xs uppercase tracking-widest text-motive-grey font-bold">
                TECHNOLOGY ECOSYSTEM
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-motive-black tracking-tight">
              Production-Grade Tools &amp; Frameworks
            </h2>
            <p className="text-motive-grey text-base">
              We select battle-tested, high-performance technologies that ensure long-term stability, rapid iteration speed, and zero vendor lock-in.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.techStack.map((stack, idx) => (
              <div
                key={idx}
                className="bg-white border border-motive-border rounded-xl p-6 shadow-subtle space-y-3"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-motive-red font-bold block">
                  {stack.category}
                </span>
                <ul className="space-y-2">
                  {stack.items.map((item, iIdx) => (
                    <li
                      key={iIdx}
                      className="text-xs font-mono font-medium text-zinc-800 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Frequently Asked Questions (FAQ) */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 space-y-3">
          <div className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-motive-red" />
            <span className="font-mono text-xs uppercase tracking-widest text-motive-grey font-bold">
              CLEAR ANSWERS
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-motive-black tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-motive-grey text-base max-w-xl mx-auto">
            Direct answers to the most common technical, commercial, and operational questions about our {service.title} services.
          </p>
        </div>

        <div className="space-y-3">
          {service.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="border border-motive-border rounded-xl overflow-hidden bg-white shadow-subtle transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 focus:outline-none hover:bg-motive-offwhite/50 transition-colors"
                >
                  <span className="font-bold text-sm sm:text-base text-motive-black">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-500 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 text-motive-red' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-zinc-600 leading-relaxed border-t border-zinc-100 bg-motive-offwhite/20">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Conversion Section */}
      <section className="bg-motive-dark text-white py-16 sm:py-20 border-t border-motive-darkborder relative overflow-hidden">
        <div className="absolute inset-0 grid-bg-dark opacity-30 pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-300">
              ENGINEERING ADVISORY OPEN
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            Ready to Build Your{' '}
            <span className="text-motive-red">{service.title}</span>?
          </h2>

          <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Schedule a technical discovery session with our senior engineers. We review your existing architecture, identify operational friction, and map out an execution blueprint.
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-motive-red text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-motive-red-hover transition-colors shadow-lg shadow-red-900/30"
            >
              <span>Schedule Architecture Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`tel:${COMPANY_INFO.primaryPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-zinc-900 border border-zinc-800 text-white text-xs font-mono rounded hover:bg-zinc-800 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-motive-red" />
              <span>Call {COMPANY_INFO.primaryPhone}</span>
            </a>
          </div>

          <p className="text-[11px] font-mono text-zinc-500 pt-2">
            Zero commitment &bull; Strict NDA Protected &bull; 100% Client IP Ownership
          </p>
        </div>
      </section>
    </div>
  );
};
