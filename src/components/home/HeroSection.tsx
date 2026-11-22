'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  Star,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#F6F6F8] pt-20 sm:pt-24 lg:pt-28 pb-4 sm:pb-6 min-h-[88vh] lg:min-h-[92vh] flex flex-col justify-between border-b border-[#E4E4EC]">
      
      {/* 01: Vector Bottom-Left Dynamic Red Accent Beam */}
      <div className="absolute bottom-0 left-0 w-36 sm:w-48 md:w-56 h-28 pointer-events-none z-10 select-none">
        <svg viewBox="0 0 200 100" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="redAccentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E50914" />
              <stop offset="60%" stopColor="#C40812" />
              <stop offset="100%" stopColor="#660000" />
            </linearGradient>
          </defs>
          <polygon points="0,15 185,100 0,100" fill="url(#redAccentGrad)" />
          <line x1="0" y1="15" x2="185" y2="100" stroke="#FF5555" strokeWidth="2" opacity="0.75" />
        </svg>
      </div>

      {/* 02: Full-Bleed 3D Environment (Desktop: 4K Super-Resolution with Organic Alpha Blend into #F6F6F8) */}
      <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[50%] xl:w-[52%] 2xl:w-[50%] select-none z-0">
        <div className="relative w-full h-full">
          <Image
            src="/images/hero-stage-4k-perfect.png"
            alt="Motive Technologies 3D Intelligent Systems Platform"
            fill
            className="object-cover object-right-bottom"
            style={{ objectFit: 'cover', objectPosition: 'right bottom' }}
            priority
          />
        </div>

        {/* Interactive Clickable Hotspots overlaying the 4 Floating Cards */}
        <div className="absolute inset-0 z-10 pointer-events-auto">
          {/* 1: Web Development (Top Left Card) */}
          <Link
            href="/services/website-development"
            className="absolute top-[18%] left-[10%] w-[27%] h-[16%] rounded-2xl transition-all duration-200 hover:ring-2 hover:ring-[#E50914]/50 hover:bg-red-500/5 hover:-translate-y-0.5 cursor-pointer"
            title="Web Development: Fast, Modern, and Beautiful."
            aria-label="Web Development: Fast, Modern, and Beautiful."
          />

          {/* 2: AI Solutions (Top Right Card) */}
          <Link
            href="/services/ai-agents"
            className="absolute top-[12%] right-[6%] w-[31%] h-[16%] rounded-2xl transition-all duration-200 hover:ring-2 hover:ring-[#E50914]/50 hover:bg-red-500/5 hover:-translate-y-0.5 cursor-pointer"
            title="AI Solutions: Smarter. Faster. Scalable."
            aria-label="AI Solutions: Smarter. Faster. Scalable."
          />

          {/* 3: Automation (Bottom Left Card) */}
          <Link
            href="/services/ai-automation"
            className="absolute bottom-[28%] left-[5%] w-[24%] h-[14%] rounded-2xl transition-all duration-200 hover:ring-2 hover:ring-[#E50914]/50 hover:bg-red-500/5 hover:-translate-y-0.5 cursor-pointer"
            title="Automation: Work Smarter with Zero Copy-Pasting."
            aria-label="Automation: Work Smarter with Zero Copy-Pasting."
          />

          {/* 4: Business Growth (Bottom Right Card) */}
          <Link
            href="/services/seo-digital-growth"
            className="absolute bottom-[30%] right-[4%] w-[25%] h-[14%] rounded-2xl transition-all duration-200 hover:ring-2 hover:ring-[#E50914]/50 hover:bg-red-500/5 hover:-translate-y-0.5 cursor-pointer"
            title="Business Growth: Rank High on Google & AI."
            aria-label="Business Growth: Rank High on Google & AI."
          />
        </div>
      </div>

      {/* 03: Foreground Full-Width Container (Aligned Edge-to-Edge with Navbar) */}
      <div className="relative z-10 w-full max-w-[1780px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-4">
          
          {/* LEFT COLUMN: Badge, Headline, Simple Subtitle, Buttons, Trust Indicators */}
          <div className="lg:col-span-6 xl:col-span-6 max-w-[540px] xl:max-w-[620px] text-left space-y-6 sm:space-y-7 relative z-10">
            
            {/* Top Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-zinc-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
              <span className="w-2 h-2 rounded-full bg-[#E50914] shrink-0" />
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-zinc-700">
                SMART AI &bull; FAST WEBSITES &bull; REAL BUSINESS GROWTH
              </span>
            </div>

            {/* Editorial Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[46px] xl:text-[54px] font-extrabold tracking-tight text-zinc-950 leading-[1.08]">
              Building Intelligent<br />
              Systems for a<br />
              <span className="text-[#E50914]">Smarter Business Future.</span>
            </h1>

            {/* Simple, Human, Jargon-Free Description */}
            <p className="text-base sm:text-lg text-zinc-600 max-w-xl leading-relaxed font-normal">
              We help your business run smoothly, save hours of manual work, and win more customers. We build smart AI helpers that answer your WhatsApp messages in seconds, create fast modern websites that look great on any phone, and help people find you on Google.
            </p>

            {/* Call To Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-black hover:bg-[#E50914] text-white text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 group"
              >
                <span>Schedule a Discovery Call</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white hover:bg-zinc-50 text-zinc-900 border border-zinc-300 hover:border-zinc-400 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 shadow-sm hover:-translate-y-0.5 group"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Three Trust Indicators with Red Icons & Clean Dividers */}
            <div className="pt-4 sm:pt-6 grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-7 border-t border-zinc-200/80 sm:border-0 mt-2 sm:mt-0 pt-3 sm:pt-6">
              {/* Metric 1: Fast Delivery */}
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-1.5 sm:gap-2.5 text-center sm:text-left">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-[#E50914] shrink-0" strokeWidth={2.2} />
                <div className="flex flex-col">
                  <span className="text-[11px] sm:text-sm font-bold text-zinc-950 leading-tight">
                    Fast Delivery
                  </span>
                  <span className="text-[10px] sm:text-xs text-zinc-500 font-medium whitespace-nowrap">
                    in 24&ndash;48 Hours
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="hidden sm:block h-8 w-px bg-zinc-300" />

              {/* Metric 2: Trusted by */}
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-1.5 sm:gap-2.5 text-center sm:text-left">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#E50914] shrink-0" strokeWidth={2.2} />
                <div className="flex flex-col">
                  <span className="text-[11px] sm:text-sm font-bold text-zinc-950 leading-tight">
                    Trusted by
                  </span>
                  <span className="text-[10px] sm:text-xs text-zinc-500 font-medium whitespace-nowrap">
                    100+ Clients
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="hidden sm:block h-8 w-px bg-zinc-300" />

              {/* Metric 3: Client Rating */}
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-1.5 sm:gap-2.5 text-center sm:text-left">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-[#E50914] shrink-0 fill-[#E50914]/15" strokeWidth={2.2} />
                <div className="flex flex-col">
                  <span className="text-[11px] sm:text-sm font-bold text-zinc-950 leading-tight">
                    4.9/5
                  </span>
                  <span className="text-[10px] sm:text-xs text-zinc-500 font-medium whitespace-nowrap">
                    Client Rating
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* On Mobile / Tablet (< lg): Centered 3D stage with soft vignette blending */}
          <div className="lg:hidden relative w-full max-w-md mx-auto px-4 mt-8 flex justify-center">
            <div className="relative w-full aspect-square max-w-[360px]">
              <Image
                src="/images/hero-stage-mobile.png"
                alt="Motive Technologies 3D Intelligent Systems Platform"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

        </div>
      </div>

      {/* 04: Bottom Center Scroll to Explore Prompt */}
      <div className="relative z-10 pt-4 pb-2 flex flex-col items-center justify-center text-center select-none">
        <a
          href="#capabilities"
          className="inline-flex flex-col items-center gap-1.5 text-zinc-400 hover:text-zinc-600 transition-colors group cursor-pointer"
          aria-label="Scroll to explore"
        >
          <div className="w-4 h-6 rounded-full border border-zinc-400 group-hover:border-zinc-600 flex items-start justify-center p-0.5 transition-colors">
            <div className="w-1 h-1.5 bg-zinc-400 group-hover:bg-[#E50914] rounded-full animate-bounce transition-colors" />
          </div>
          <span className="text-[10px] font-medium tracking-wider uppercase text-zinc-500">
            Scroll to explore
          </span>
        </a>
      </div>
    </section>
  );
};
