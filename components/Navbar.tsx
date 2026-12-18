'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandMark } from './BrandMark';
import { SERVICE_DROPDOWN_ORDER, SERVICES } from '@/content/services';

const NAV_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const orderedServices = SERVICE_DROPDOWN_ORDER.map((slug) =>
    SERVICES.find((s) => s.slug === slug),
  ).filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => {
            setServicesOpen(false);
            setMobileOpen(false);
          }}
          className="inline-flex items-center shrink-0 focus:outline-none"
          aria-label="Backbenchers Lab home"
        >
          <BrandMark variant="light" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1.5">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                pathname.startsWith('/services')
                  ? 'text-[#FC5200] bg-[#FFF8F3]'
                  : 'text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#FC5200]' : 'text-[#64748B]'
                }`}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-full mt-2 w-[560px] rounded-2xl border border-black/10 bg-white p-4 shadow-[0_24px_60px_rgba(15,23,42,0.12)]"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-black/5 pb-2.5 px-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#64748B]">
                      Seven services, one team
                    </span>
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#B53C00] hover:underline"
                    >
                      All Services
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {orderedServices.map((service) => {
                      const active = pathname === `/services/${service.slug}`;
                      return (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          onClick={() => setServicesOpen(false)}
                          className={`group rounded-xl p-2.5 transition-colors ${
                            active
                              ? 'bg-[#FFF8F3] border border-[#FC5200]/25'
                              : 'hover:bg-[#FFF8F3] border border-transparent'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm font-semibold text-[#0F172A] group-hover:text-[#FC5200] transition-colors">
                              {service.title}
                            </span>
                            <span className="font-mono text-[11px] font-medium text-[#64748B]">
                              from {service.startingPrice}
                            </span>
                          </div>
                          <p className="mt-0.5 line-clamp-1 text-xs text-[#64748B]">
                            {service.heroSubheading}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#FC5200] bg-[#FFF8F3]'
                    : 'text-[#0F172A] hover:bg-[#F8FAFC]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FD7705] via-[#FC5200] to-[#E64601] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(252,82,0,0.28)] transition-all hover:brightness-105 whitespace-nowrap shrink-0"
          >
            Get a Free Quote
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-white text-[#0F172A] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-black/10 bg-white"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                    Services
                  </span>
                  <Link
                    href="/services"
                    onClick={() => setMobileOpen(false)}
                    className="text-xs font-semibold text-[#B53C00]"
                  >
                    Overview →
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {orderedServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-[#FFF8F3] min-h-[44px]"
                    >
                      <span>{service.title}</span>
                      <span className="font-mono text-xs text-[#64748B]">{service.startingPrice}+</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-t border-black/10 pt-3 grid grid-cols-2 gap-1.5">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC] min-h-[44px]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FD7705] to-[#FC5200] px-4 py-3 text-sm font-semibold text-white min-h-[44px]"
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
