import React from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_INFO } from '@/content/site';

interface CtaBannerProps {
  heading?: string;
  subheading?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showWhatsApp?: boolean;
  tone?: 'obsidian' | 'cream';
}

export function CtaBanner({
  heading = "Have a project in mind? Let's build it together.",
  subheading = "Tell us what you need. You'll get a clear plan, timeline and quote within 48 hours, free.",
  primaryLabel = 'Book a Free Consultation',
  primaryHref = '/contact',
  secondaryLabel,
  secondaryHref,
  showWhatsApp = true,
  tone = 'obsidian',
}: CtaBannerProps) {
  const isDark = tone === 'obsidian';

  return (
    <section
      className={`relative overflow-hidden py-16 sm:py-20 ${
        isDark
          ? 'bg-[#0A0A0A] grid-backdrop-dark text-white'
          : 'bg-[#FFF8F3] grid-backdrop-cream text-[#0F172A] border-t border-black/10'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-full max-w-[540px] -translate-x-1/2 rounded-full bg-[#FC5200]/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className={`font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.03em] leading-[1.12] ${
            isDark ? 'text-white' : 'text-[#0F172A]'
          }`}
        >
          {heading}
        </h2>
        <p
          className={`mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-[#A3A3A3]' : 'text-[#475569]'
          }`}
        >
          {subheading}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href={primaryHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FD7705] via-[#FC5200] to-[#E64601] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(252,82,0,0.3)] transition-all hover:brightness-105 hover:-translate-y-0.5 whitespace-nowrap"
          >
            {primaryLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>

          {secondaryLabel && secondaryHref ? (
            <Link
              href={secondaryHref}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                isDark
                  ? 'border-white/20 bg-white/5 text-white hover:bg-white/10'
                  : 'border-black/15 bg-white text-[#0F172A] hover:border-black/30'
              }`}
            >
              {secondaryLabel}
            </Link>
          ) : (
            showWhatsApp && (
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  isDark
                    ? 'border-white/20 bg-white/5 text-white hover:bg-white/10'
                    : 'border-black/15 bg-white text-[#0F172A] hover:border-black/30'
                }`}
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                WhatsApp Us
              </a>
            )
          )}
        </div>
      </div>
    </section>
  );
}
