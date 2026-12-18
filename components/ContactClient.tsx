'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CONTACT_FAQS, SITE_INFO } from '@/content/site';
import {
  BUDGET_OPTIONS,
  generateLeadReference,
  NEED_OPTIONS,
  TIMELINE_OPTIONS,
  validateLeadForm,
  type LeadFormInput,
} from '@/lib/validation';
import { FaqAccordion } from './FaqAccordion';

interface ContactClientProps {
  initialNeed?: string;
}

export function ContactClient({ initialNeed = 'Website' }: ContactClientProps) {
  const validInitialNeed = (NEED_OPTIONS as readonly string[]).includes(initialNeed)
    ? initialNeed
    : 'Website';

  const [formState, setFormState] = useState<LeadFormInput>({
    need: validInitialNeed,
    fullName: '',
    workEmail: '',
    phoneWhatsapp: '',
    company: '',
    budget: '',
    timeline: '',
    projectDetails: '',
    requestNda: false,
    consultationSlot: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormInput, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateLeadForm(formState);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmittedRef(generateLeadReference());
  };

  return (
    <div className="bg-white text-[#0F172A]">
      <section className="border-b border-black/5 bg-white grid-backdrop-light py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              Contact Us
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#0F172A]">
              Let&apos;s build something great together
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#475569]">
              Tell us about your project. You&apos;ll get an honest technical recommendation, clear
              timeline and itemised written quote within 48 hours, free.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-black/10 bg-[#FFF8F3] p-5 hover:border-[#25D366]/60 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#15803D]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">WhatsApp</p>
                  <p className="text-xs text-[#64748B]">Fastest response · Live team chat</p>
                </div>
              </div>
              <p className="mt-3 font-mono text-xs font-semibold text-[#B53C00] group-hover:underline">
                {SITE_INFO.phoneCardDisplay}
              </p>
            </a>

            <a
              href={SITE_INFO.emailHref}
              className="group rounded-2xl border border-black/10 bg-[#FFF8F3] p-5 hover:border-[#FC5200]/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E5] text-[#FC5200]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">Email</p>
                  <p className="text-xs text-[#64748B]">Send brief or RFPs directly</p>
                </div>
              </div>
              <p className="mt-3 font-mono text-xs font-semibold text-[#B53C00] group-hover:underline">
                {SITE_INFO.email}
              </p>
            </a>

            <a
              href={SITE_INFO.phoneHref}
              className="group rounded-2xl border border-black/10 bg-[#FFF8F3] p-5 hover:border-[#FC5200]/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E5] text-[#FC5200]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">Call Directly</p>
                  <p className="text-xs text-[#64748B]">{SITE_INFO.businessHours}</p>
                </div>
              </div>
              <p className="mt-3 font-mono text-xs font-semibold text-[#B53C00] group-hover:underline">
                {SITE_INFO.phoneDisplay}
              </p>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FFFDFB] border-b border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
            {submittedRef ? (
              <div className="py-6 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#15803D]">
                  Reference · {submittedRef}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                  Project brief received!
                </h2>
                <p className="mx-auto max-w-md text-sm sm:text-base leading-relaxed text-[#475569]">
                  Thank you, <strong className="text-[#0F172A]">{formState.fullName}</strong>. A
                  project lead will review your <strong className="text-[#0F172A]">{formState.need}</strong>{' '}
                  requirements and email <strong className="text-[#0F172A]">{formState.workEmail}</strong>{' '}
                  within 1 business hour.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setFormState((prev) => ({
                        ...prev,
                        fullName: '',
                        workEmail: '',
                        phoneWhatsapp: '',
                        company: '',
                        projectDetails: '',
                      }));
                    }}
                    className="rounded-xl border border-black/15 px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#FC5200]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    Chat on WhatsApp now
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                    Tell us about your project
                  </h2>
                  <p className="mt-1 text-sm text-[#475569]">
                    Fields marked * are required so our engineering lead can scope accurately.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                    1. What do you need? *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {NEED_OPTIONS.map((option) => {
                      const active = formState.need === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setFormState((p) => ({ ...p, need: option }))}
                          className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors min-h-[40px] cursor-pointer ${
                            active
                              ? 'bg-[#FC5200] text-white shadow-xs'
                              : 'border border-black/10 bg-[#FFFDFB] text-[#475569] hover:border-black/30 hover:text-[#0F172A]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  {errors.need && (
                    <p className="mt-1.5 text-xs font-medium text-[#DC2626]">{errors.need}</p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formState.fullName}
                      onChange={(e) => setFormState((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="e.g. Tariq Rahman"
                      className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#FC5200] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-[#DC2626]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formState.workEmail}
                      onChange={(e) => setFormState((p) => ({ ...p, workEmail: e.target.value }))}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#FC5200] focus:outline-none"
                    />
                    {errors.workEmail && (
                      <p className="mt-1 text-xs font-medium text-[#DC2626]">{errors.workEmail}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formState.phoneWhatsapp}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, phoneWhatsapp: e.target.value }))
                      }
                      placeholder="+880 1XXX-XXXXXX"
                      className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#FC5200] focus:outline-none"
                    />
                    {errors.phoneWhatsapp && (
                      <p className="mt-1 text-xs font-medium text-[#DC2626]">
                        {errors.phoneWhatsapp}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formState.company}
                      onChange={(e) => setFormState((p) => ({ ...p, company: e.target.value }))}
                      placeholder="Company name"
                      className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#FC5200] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                      Estimated Budget
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {BUDGET_OPTIONS.map((budget) => {
                        const active = formState.budget === budget;
                        return (
                          <button
                            key={budget}
                            type="button"
                            onClick={() =>
                              setFormState((p) => ({
                                ...p,
                                budget: p.budget === budget ? '' : budget,
                              }))
                            }
                            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#0F172A] text-white'
                                : 'border border-black/10 bg-[#FFFDFB] text-[#475569] hover:text-[#0F172A]'
                            }`}
                          >
                            {budget}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                      Target Timeline
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TIMELINE_OPTIONS.map((tl) => {
                        const active = formState.timeline === tl;
                        return (
                          <button
                            key={tl}
                            type="button"
                            onClick={() =>
                              setFormState((p) => ({
                                ...p,
                                timeline: p.timeline === tl ? '' : tl,
                              }))
                            }
                            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#0F172A] text-white'
                                : 'border border-black/10 bg-[#FFFDFB] text-[#475569] hover:text-[#0F172A]'
                            }`}
                          >
                            {tl}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                  >
                    Project Summary *
                  </label>
                  <textarea
                    id="contact-details"
                    rows={4}
                    value={formState.projectDetails}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, projectDetails: e.target.value }))
                    }
                    placeholder="What problem are you solving, who are the users, and do you have any must-have integrations?"
                    className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#FC5200] focus:outline-none"
                  />
                  {errors.projectDetails && (
                    <p className="mt-1 text-xs font-medium text-[#DC2626]">
                      {errors.projectDetails}
                    </p>
                  )}
                </div>

                <label className="flex items-center gap-2.5 text-sm text-[#475569] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.requestNda}
                    onChange={(e) => setFormState((p) => ({ ...p, requestNda: e.target.checked }))}
                    className="h-4 w-4 rounded border-black/25 accent-[#FC5200]"
                  />
                  <span>Send me a mutual NDA before we talk</span>
                </label>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-[#FD7705] via-[#FC5200] to-[#E64601] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(252,82,0,0.28)] hover:brightness-105 transition-all cursor-pointer"
                >
                  Request Free Consultation &amp; Quote
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-black/10 bg-[#0A0A0A] p-6 sm:p-7 text-white">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FD7705]">
                What happens next
              </p>
              <ol className="mt-5 space-y-4">
                {[
                  {
                    step: '01',
                    title: 'Reply within 1 business hour',
                    detail: 'A technical project lead reviews your brief and schedules a call.',
                  },
                  {
                    step: '02',
                    title: 'Free 30-min discovery call',
                    detail: 'We align on workflows, users and practical stack options.',
                  },
                  {
                    step: '03',
                    title: 'Written quote in 48 hours',
                    detail: 'Clear itemised scope, milestone schedule and fixed pricing.',
                  },
                ].map((item) => (
                  <li key={item.step} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-[#FD7705] pt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-white">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#A3A3A3]">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#FC5200] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">Business Hours</p>
                  <p className="mt-0.5 text-xs text-[#475569]">{SITE_INFO.businessHours}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#64748B]">
                    {SITE_INFO.timezone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-black/5">
                <MapPin className="h-5 w-5 text-[#FC5200] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">Visit Us in Dhaka</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                    {SITE_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-black/5">
                <ShieldCheck className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">
                    100% Source Code Ownership
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    Every custom build ships directly to your repository and hosting accounts.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FFF8F3]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-bold tracking-[-0.03em] text-[#0F172A] mb-8">
            Before you reach out
          </h2>
          <FaqAccordion items={CONTACT_FAQS} defaultOpenIndex={0} />
        </div>
      </section>
    </div>
  );
}
