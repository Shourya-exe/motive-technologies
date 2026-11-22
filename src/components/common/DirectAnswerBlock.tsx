'use client';

import React from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface DirectAnswerBlockProps {
  question: string;
  directAnswer: string;
  keyTakeaways: string[];
  ctaUrl?: string;
  ctaText?: string;
}

export const DirectAnswerBlock: React.FC<DirectAnswerBlockProps> = ({
  question,
  directAnswer,
  keyTakeaways,
  ctaUrl,
  ctaText,
}) => {
  return (
    <article className="my-8 sm:my-10 p-7 sm:p-10 bg-white rounded-2xl border border-zinc-200/90 shadow-subtle hover:border-zinc-300 hover:shadow-premium transition-all duration-300 relative overflow-hidden">
      {/* Subtle top accent gradient line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-motive-red via-red-500 to-zinc-900" />

      <div className="space-y-6">
        {/* Header eyebrow badge row */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700">
            <span className="w-1.5 h-1.5 rounded-full bg-motive-red" />
            <span className="font-bold uppercase tracking-wider text-[11px]">
              QUICK OVERVIEW &bull; WHY MOTIVE
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Guaranteed Quality &amp; Full Ownership</span>
          </span>
        </div>

        {/* Question Heading */}
        <h3 className="text-2xl sm:text-3xl font-extrabold text-motive-black tracking-tight leading-tight">
          {question}
        </h3>

        {/* Direct Answer Paragraph */}
        <p className="text-base sm:text-lg text-zinc-600 leading-relaxed font-normal">
          {directAnswer}
        </p>

        {/* Key Architecture Takeaways */}
        <div className="pt-2 space-y-3">
          <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">
            KEY BENEFITS FOR YOUR BUSINESS
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {keyTakeaways.map((takeaway, idx) => (
              <div
                key={idx}
                className="group flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-motive-offwhite/70 border border-zinc-200/80 hover:border-zinc-300 hover:bg-white hover:shadow-subtle transition-all duration-200"
              >
                <div className="w-6 h-6 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center text-motive-red shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                  <CheckCircle2 className="w-3.5 h-3.5 text-motive-red" />
                </div>
                <span className="text-xs sm:text-sm text-zinc-800 font-medium leading-relaxed">
                  {takeaway}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Optional Action CTA */}
        {ctaUrl && ctaText && (
          <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400 hidden sm:inline">
              You Own 100% of Your Code &amp; Data
            </span>
            <Link
              href={ctaUrl}
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-motive-red hover:text-motive-black transition-colors group"
            >
              <span>{ctaText}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
};
