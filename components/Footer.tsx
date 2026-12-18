'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_INFO } from '@/content/site';
import { validateNewsletterEmail } from '@/lib/validation';

const FOOTER_SERVICES = [
  { label: 'Website Development', href: '/services/website-development' },
  { label: 'Custom Web Apps', href: '/services/custom-web-applications' },
  { label: 'Mobile Apps', href: '/services/mobile-app-development' },
  { label: 'ERP Software', href: '/services/erp-software' },
  { label: 'HRM Software', href: '/services/hrm-software' },
  { label: 'AI Agents', href: '/services/ai-agents' },
  { label: 'AI Chatbots', href: '/services/ai-chatbots' },
] as const;

const FOOTER_COMPANY = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
] as const;

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'error' | 'success'; message: string }>({
    type: 'idle',
    message: '',
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateNewsletterEmail(email);
    if (!check.valid) {
      setStatus({ type: 'error', message: check.error ?? 'Enter a valid email address.' });
      return;
    }
    setStatus({ type: 'success', message: "You're subscribed — one practical dispatch a month." });
    setEmail('');
  };

  return (
    <>
      <footer className="bg-[#0A0A0A] text-white border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <Link href="/" className="inline-flex items-center" aria-label="Backbenchers Lab home">
                <BrandMark variant="dark" />
              </Link>
              <p className="max-w-md text-sm leading-relaxed text-[#A3A3A3]">
                {SITE_INFO.subtitle}
              </p>

              <div className="max-w-md pt-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-2.5">
                  Get product updates
                </p>
                <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
                    }}
                    placeholder="you@company.com"
                    aria-label="Work email for product updates"
                    className="w-full rounded-xl border border-white/15 bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#FD7705] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FD7705] to-[#FC5200] px-4 py-2.5 text-sm font-semibold text-white shrink-0 hover:brightness-110 cursor-pointer"
                  >
                    Subscribe
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
                {status.message && (
                  <p
                    className={`mt-2 text-xs ${
                      status.type === 'error' ? 'text-rose-400' : 'text-emerald-400'
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 pt-1 text-xs text-[#A3A3A3]">
                <a
                  href={SITE_INFO.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Facebook
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-semibold text-white mb-4">Services</h3>
              <ul className="space-y-2.5 text-sm text-[#A3A3A3]">
                {FOOTER_SERVICES.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2.5 text-sm text-[#A3A3A3]">
                {FOOTER_COMPANY.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/services" className="hover:text-white transition-colors">
                    All Services
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-semibold text-white mb-4">Contact</h3>
              <ul className="space-y-3 text-sm text-[#A3A3A3]">
                <li>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#FD7705] shrink-0" />
                    <span className="tabular-nums">{SITE_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_INFO.emailHref}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#FD7705] shrink-0" />
                    <span>{SITE_INFO.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2 leading-relaxed">
                  <MapPin className="h-4 w-4 text-[#FD7705] shrink-0 mt-0.5" />
                  <span>{SITE_INFO.address}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#737373]">
            <p>© {new Date().getFullYear()} Backbenchers Lab. All rights reserved.</p>
            <p>Made in Dhaka, Bangladesh</p>
          </div>
        </div>
      </footer>

      <a
        href={SITE_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_28px_rgba(22,163,74,0.35)] transition-transform hover:scale-105 whitespace-nowrap"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">Chat with us on WhatsApp</span>
      </a>
    </>
  );
}
