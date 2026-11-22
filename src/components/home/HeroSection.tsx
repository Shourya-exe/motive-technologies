'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  Star,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Ensure autoplay on mobile and low-power devices
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay policy handled via playsInline & muted
      });
    }
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#070709] pt-20 sm:pt-24 lg:pt-32 pb-3 sm:pb-6 min-h-[85vh] sm:min-h-[88vh] lg:min-h-[92vh] flex flex-col justify-between border-b border-zinc-800">
      
      {/* 01: High-Performance Full-Bleed Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster="/images/hero-video-poster.jpg"
          className="w-full h-full object-cover object-center"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Cinematic Directional Overlay: Ensures 100% typography contrast while letting 3D motion shine */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070709]/95 via-[#070709]/75 to-[#070709]/20 lg:from-[#070709]/92 lg:via-[#070709]/60 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070709]/80 via-transparent to-[#070709]" />
        
        {/* Soft Red Ambient Radial Core */}
        <div className="absolute bottom-0 left-0 w-[480px] h-[320px] bg-[#E50914]/15 blur-[140px] rounded-full pointer-events-none" />
      </div>

      {/* 02: Foreground Full-Width Container (Aligned Edge-to-Edge with Navbar) */}
      <div className="relative z-10 w-full max-w-[1780px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center py-2 sm:py-4">
          
          {/* LEFT COLUMN: Badge, Headline, Simple Subtitle, Buttons, Trust Indicators */}
          <div className="lg:col-span-7 xl:col-span-6 max-w-[560px] xl:max-w-[640px] text-left space-y-4 sm:space-y-6 lg:space-y-7 relative z-10">
            
            {/* Top Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-zinc-200 shadow-sm">
              <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[#E50914] shadow-[0_0_10px_#E50914] shrink-0" />
              <span className="text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-zinc-200">
                SMART AI &bull; FAST WEBSITES &bull; REAL BUSINESS GROWTH
              </span>
            </div>

            {/* Editorial Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[46px] xl:text-[54px] font-extrabold tracking-tight text-white leading-[1.08] drop-shadow-sm">
              Building Intelligent<br />
              Systems for a<br />
              <span className="text-[#E50914] drop-shadow-[0_0_30px_rgba(229,9,20,0.35)]">
                Smarter Business Future.
              </span>
            </h1>

            {/* Simple, Human, Jargon-Free Description */}
            <p className="text-sm sm:text-base lg:text-lg text-zinc-300 max-w-xl leading-relaxed font-normal">
              We help your business run smoothly, save hours of manual work, and win more customers. We build smart AI helpers that answer your WhatsApp messages in seconds, create fast modern websites that look great on any phone, and help people find you on Google.
            </p>

            {/* Call To Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 pt-1 sm:pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-[#E50914] hover:bg-[#ff1e27] text-white text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 shadow-[0_0_20px_rgba(229,9,20,0.4)] hover:shadow-[0_0_30px_rgba(229,9,20,0.6)] hover:-translate-y-0.5 group"
              >
                <span>Schedule a Discovery Call</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 hover:-translate-y-0.5 group"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Three Trust Indicators with Red Icons & Clean Dividers */}
            <div className="pt-3 sm:pt-6 grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-7 border-t border-white/10 sm:border-0 mt-1 sm:mt-0">
              {/* Metric 1: Fast Delivery */}
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-2.5 text-center sm:text-left">
                <Zap className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#E50914] shrink-0 drop-shadow-[0_0_8px_rgba(229,9,20,0.5)]" strokeWidth={2.2} />
                <div className="flex flex-col">
                  <span className="text-[10px] sm:text-sm font-bold text-white leading-tight">
                    Fast Delivery
                  </span>
                  <span className="text-[9px] sm:text-xs text-zinc-400 font-medium whitespace-nowrap">
                    in 24&ndash;48 Hours
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="hidden sm:block h-8 w-px bg-white/15" />

              {/* Metric 2: Trusted by */}
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-2.5 text-center sm:text-left">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#E50914] shrink-0 drop-shadow-[0_0_8px_rgba(229,9,20,0.5)]" strokeWidth={2.2} />
                <div className="flex flex-col">
                  <span className="text-[10px] sm:text-sm font-bold text-white leading-tight">
                    Trusted by
                  </span>
                  <span className="text-[9px] sm:text-xs text-zinc-400 font-medium whitespace-nowrap">
                    100+ Clients
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="hidden sm:block h-8 w-px bg-white/15" />

              {/* Metric 3: Client Rating */}
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-2.5 text-center sm:text-left">
                <Star className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#E50914] shrink-0 fill-[#E50914] drop-shadow-[0_0_8px_rgba(229,9,20,0.5)]" strokeWidth={2.2} />
                <div className="flex flex-col">
                  <span className="text-[10px] sm:text-sm font-bold text-white leading-tight">
                    4.9/5
                  </span>
                  <span className="text-[9px] sm:text-xs text-zinc-400 font-medium whitespace-nowrap">
                    Client Rating
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Cinematic Open Visual Field where 3D video motions & holographic elements animate */}
          <div className="hidden lg:flex lg:col-span-5 xl:col-span-6 justify-end items-center relative z-10 pointer-events-none">
            {/* Visual breathing space allowing the 3D cinematic video to take center stage */}
          </div>

        </div>
      </div>

      {/* 03: Bottom Center Scroll to Explore Prompt */}
      <div className="relative z-10 pt-4 pb-2 flex flex-col items-center justify-center text-center select-none">
        <a
          href="#capabilities"
          className="inline-flex flex-col items-center gap-1.5 text-zinc-400 hover:text-white transition-colors group cursor-pointer"
          aria-label="Scroll to explore"
        >
          <div className="w-4 h-6 rounded-full border border-zinc-600 group-hover:border-zinc-400 flex items-start justify-center p-0.5 transition-colors">
            <div className="w-1 h-1.5 bg-[#E50914] rounded-full animate-bounce shadow-[0_0_8px_#E50914]" />
          </div>
          <span className="text-[10px] font-medium tracking-wider uppercase text-zinc-400 group-hover:text-zinc-200">
            Scroll to explore
          </span>
        </a>
      </div>
    </section>
  );
};
