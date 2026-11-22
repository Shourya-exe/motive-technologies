'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Box, Cpu, Code2, TrendingUp } from 'lucide-react';

export const BrandIntroSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#F6F6F8] border-b border-[#E4E4EC]">
      <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        
        {/* Section Header: Clean Left-Aligned Headline & Subtitle matching the reference layout */}
        <div className="max-w-4xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E50914]" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-500">
              SERVICES &amp; ARCHITECTURES
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-950 leading-[1.12]">
            Our services &amp; solutions
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed mt-4 font-normal max-w-3xl">
            Enhance, automate, and scale your business with our professional digital engineering services. We build custom AI assistants, deliver lightning-fast modern websites, and optimize search engine visibility to support your continuous success.
          </p>
        </div>

        {/* 3-Card Grid Matching the User's Reference Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          
          {/* Card 1: AI & Automation */}
          <div className="bg-white rounded-xl border border-zinc-200/90 shadow-sm hover:shadow-md transition-all duration-300 p-8 sm:p-9 flex flex-col justify-between group">
            <div>
              {/* Top Outline Icon Badge */}
              <div className="w-12 h-12 rounded-xl border border-red-200/90 bg-red-50/50 flex items-center justify-center text-[#E50914] mb-6 group-hover:scale-105 transition-transform">
                <Cpu className="w-5 h-5 stroke-[2.2]" />
              </div>

              {/* Card Title */}
              <h3 className="text-2xl font-bold text-zinc-950 mb-3 tracking-tight">
                Smart AI &amp; Automation
              </h3>

              {/* Description Paragraph */}
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6 font-normal">
                Comprehensive AI assistant solutions, including 24/7 WhatsApp customer reply systems, autonomous workflow automation, and custom CRM integrations to eliminate repetitive manual work.
              </p>

              {/* Checklist Points with Box Icons */}
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2.5 text-sm text-zinc-700 font-medium">
                  <Box className="w-4 h-4 text-[#E50914] mt-0.5 shrink-0" strokeWidth={2.2} />
                  <span>24/7 WhatsApp AI customer reply agents</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-zinc-700 font-medium">
                  <Box className="w-4 h-4 text-[#E50914] mt-0.5 shrink-0" strokeWidth={2.2} />
                  <span>Autonomous workflow &amp; CRM data sync</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-zinc-700 font-medium">
                  <Box className="w-4 h-4 text-[#E50914] mt-0.5 shrink-0" strokeWidth={2.2} />
                  <span>Routine busywork elimination &amp; reports</span>
                </li>
              </ul>
            </div>

            {/* Bottom Button: Black button matching reference */}
            <div className="pt-2">
              <Link
                href="/services/ai-automation"
                className="w-full py-3.5 px-4 bg-zinc-950 hover:bg-[#E50914] text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow group/btn"
              >
                <span>Get an AI Assessment</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Card 2: Custom Software Development */}
          <div className="bg-white rounded-xl border border-zinc-200/90 shadow-sm hover:shadow-md transition-all duration-300 p-8 sm:p-9 flex flex-col justify-between group">
            <div>
              {/* Top Outline Icon Badge */}
              <div className="w-12 h-12 rounded-xl border border-red-200/90 bg-red-50/50 flex items-center justify-center text-[#E50914] mb-6 group-hover:scale-105 transition-transform">
                <Code2 className="w-5 h-5 stroke-[2.2]" />
              </div>

              {/* Card Title */}
              <h3 className="text-2xl font-bold text-zinc-950 mb-3 tracking-tight">
                Custom Software Development
              </h3>

              {/* Description Paragraph */}
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6 font-normal">
                Tailored high-performance software solutions designed to meet your unique business requirements, from corporate websites to customer portals and cross-platform mobile apps.
              </p>

              {/* Checklist Points with Box Icons */}
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2.5 text-sm text-zinc-700 font-medium">
                  <Box className="w-4 h-4 text-[#E50914] mt-0.5 shrink-0" strokeWidth={2.2} />
                  <span>Tailored enterprise software &amp; SaaS portals</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-zinc-700 font-medium">
                  <Box className="w-4 h-4 text-[#E50914] mt-0.5 shrink-0" strokeWidth={2.2} />
                  <span>Sub-second load times on any smartphone</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-zinc-700 font-medium">
                  <Box className="w-4 h-4 text-[#E50914] mt-0.5 shrink-0" strokeWidth={2.2} />
                  <span>Cross-platform iOS &amp; Android mobile apps</span>
                </li>
              </ul>
            </div>

            {/* Bottom Button: Red button matching reference */}
            <div className="pt-2">
              <Link
                href="/services/website-development"
                className="w-full py-3.5 px-4 bg-[#E50914] hover:bg-[#c40812] text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow group/btn"
              >
                <span>Request a Free Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Card 3: SEO & Digital Growth */}
          <div className="bg-white rounded-xl border border-zinc-200/90 shadow-sm hover:shadow-md transition-all duration-300 p-8 sm:p-9 flex flex-col justify-between group">
            <div>
              {/* Top Outline Icon Badge */}
              <div className="w-12 h-12 rounded-xl border border-red-200/90 bg-red-50/50 flex items-center justify-center text-[#E50914] mb-6 group-hover:scale-105 transition-transform">
                <TrendingUp className="w-5 h-5 stroke-[2.2]" />
              </div>

              {/* Card Title */}
              <h3 className="text-2xl font-bold text-zinc-950 mb-3 tracking-tight">
                IT Consulting &amp; Growth
              </h3>

              {/* Description Paragraph */}
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6 font-normal">
                Expert guidance on IT strategy, digital transformation, and generative AI search optimization, helping your business leverage technology for optimal efficiency and revenue growth.
              </p>

              {/* Checklist Points with Box Icons */}
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2.5 text-sm text-zinc-700 font-medium">
                  <Box className="w-4 h-4 text-[#E50914] mt-0.5 shrink-0" strokeWidth={2.2} />
                  <span>Technology strategy and infrastructure planning</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-zinc-700 font-medium">
                  <Box className="w-4 h-4 text-[#E50914] mt-0.5 shrink-0" strokeWidth={2.2} />
                  <span>Top rankings on Google, ChatGPT &amp; Perplexity</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-zinc-700 font-medium">
                  <Box className="w-4 h-4 text-[#E50914] mt-0.5 shrink-0" strokeWidth={2.2} />
                  <span>Digital transformation and workflow automation</span>
                </li>
              </ul>
            </div>

            {/* Bottom Button: Red button matching reference */}
            <div className="pt-2">
              <Link
                href="/services/seo-digital-growth"
                className="w-full py-3.5 px-4 bg-[#E50914] hover:bg-[#c40812] text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow group/btn"
              >
                <span>Schedule a Strategy Session</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
