'use client';

import '@/layouts/interior.css';
import { StudioDrawing } from '@/components/StudioDrawing';
import { motion } from 'motion/react';
import { MOTION_CONFIG as M } from '@/motion/config';
import { useMotionPaused } from '@/motion/preferences';
import styles from '@/layouts/contact.module.css';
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
  const paused = useMotionPaused();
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

  // Validate only for visual feedback. Submission and messages use the original handler.
  const validation = validateLeadForm(formState);
  const check = (name: keyof LeadFormInput) => {
    if (!formState[name] || !String(formState[name]).trim() || errors[name] || validation.errors[name]) return null;
    return (
      <motion.span aria-hidden className={styles.valid} initial={paused ? false : { scale: 0 }}
        animate={{ scale: 1 }} transition={M.spring.snappy}><CheckCircle2 size={16} /></motion.span>
    );
  };

  return (
    <div className="interior">
      <section className="mast illustrated">
        <div className="wrap">
          <div className="study-pair">
          <div className="max-w-3xl">
            <p className="eyebrow">
              Contact Us
            </p>
            <h1 className="detail-title">
              Let&apos;s build something great together
            </h1>
            <p className="lead">
              Tell us about your project. You&apos;ll get an honest technical recommendation, clear
              timeline and itemised written quote within 48 hours, free.
            </p>
          </div>

          <StudioDrawing kind="contact"/>
          </div>
          <div className="contact-channels mt-10 grid gap-4 md:grid-cols-3">
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group panel p-5 hover:border-violet-400/60"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366]/15 page-good">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold page-ink">WhatsApp</p>
                  <p className="text-xs muted">Fastest response · Live team chat</p>
                </div>
              </div>
              <p className="mt-3 font-mono text-xs font-semibold accent group-hover:underline">
                {SITE_INFO.phoneCardDisplay}
              </p>
            </a>

            <a
              href={SITE_INFO.emailHref}
              className="group panel p-5 hover:border-violet-400/60"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/15 accent">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold page-ink">Email</p>
                  <p className="text-xs muted">Send brief or RFPs directly</p>
                </div>
              </div>
              <p className="mt-3 font-mono text-xs font-semibold accent group-hover:underline">
                {SITE_INFO.email}
              </p>
            </a>

            <a
              href={SITE_INFO.phoneHref}
              className="group panel p-5 hover:border-violet-400/60"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/15 accent">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold page-ink">Call Directly</p>
                  <p className="text-xs muted">{SITE_INFO.businessHours}</p>
                </div>
              </div>
              <p className="mt-3 font-mono text-xs font-semibold accent group-hover:underline">
                {SITE_INFO.phoneDisplay}
              </p>
            </a>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 panel p-5 sm:p-9">
            {submittedRef ? (
              <div className="py-6 text-center space-y-4" role="status">
                <motion.div initial={paused ? false : {scale:0}} animate={{scale:1}} transition={M.spring.gentle} className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400/10 page-good">
                  <CheckCircle2 className="h-7 w-7" />
                </motion.div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest page-good">
                  Reference · {submittedRef}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold page-ink">
                  Project brief received!
                </h2>
                <p className="mx-auto max-w-md text-base leading-relaxed ink">
                  Thank you, <strong className="page-ink">{formState.fullName}</strong>. A
                  project lead will review your <strong className="page-ink">{formState.need}</strong>{' '}
                  requirements and email <strong className="page-ink">{formState.workEmail}</strong>{' '}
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
                    className="rounded-xl border border-[var(--line)] px-5 py-2.5 text-sm font-semibold page-ink hover:border-[#121526] cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl page-surface px-5 py-2.5 text-sm font-semibold page-ink hover:bg-[#5520cc]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    Chat on WhatsApp now
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className={styles.form}>
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-tight">
                    Tell us about your project
                  </h2>
                  <p className="mt-1 text-sm ink">
                    Fields marked * are required so our engineering lead can scope accurately.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold page-ink mb-2">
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
                          aria-pressed={active} className="choice"
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  {errors.need && (
                    <motion.p role="alert" className="mt-2 text-sm page-error"
                        animate={paused ? {} : {x:[0,-M.distance.magneticPx,M.distance.magneticPx,0]}}
                        transition={{duration:M.duration.micro}}>{errors.need}</motion.p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className={styles.floating}>
                    <input
                      id="contact-name" aria-invalid={Boolean(errors.fullName)}
                      type="text"
                      value={formState.fullName}
                      onChange={(e) => setFormState((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="e.g. Tariq Rahman"
                      className="field"
                    />
                    <label
                      htmlFor="contact-name"
                      className="text-sm font-medium"
                    >
                      Full Name *
                    </label>
                    {check('fullName')}
                    {errors.fullName && (
                      <motion.p role="alert" className="mt-2 text-sm page-error"
                        animate={paused ? {} : {x:[0,-M.distance.magneticPx,M.distance.magneticPx,0]}}
                        transition={{duration:M.duration.micro}}>{errors.fullName}</motion.p>
                    )}
                  </div>

                  <div className={styles.floating}>
                    <input
                      id="contact-email" aria-invalid={Boolean(errors.workEmail)}
                      type="email"
                      value={formState.workEmail}
                      onChange={(e) => setFormState((p) => ({ ...p, workEmail: e.target.value }))}
                      placeholder="you@company.com"
                      className="field"
                    />
                    <label
                      htmlFor="contact-email"
                      className="text-sm font-medium"
                    >
                      Work Email *
                    </label>
                    {check('workEmail')}
                    {errors.workEmail && (
                      <motion.p role="alert" className="mt-2 text-sm page-error"
                        animate={paused ? {} : {x:[0,-M.distance.magneticPx,M.distance.magneticPx,0]}}
                        transition={{duration:M.duration.micro}}>{errors.workEmail}</motion.p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className={styles.floating}>
                    <input
                      id="contact-phone" aria-invalid={Boolean(errors.phoneWhatsapp)}
                      type="tel"
                      value={formState.phoneWhatsapp}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, phoneWhatsapp: e.target.value }))
                      }
                      placeholder="+880 1XXX-XXXXXX"
                      className="field"
                    />
                    <label
                      htmlFor="contact-phone"
                      className="text-sm font-medium"
                    >
                      Phone / WhatsApp
                    </label>
                    {check('phoneWhatsapp')}
                    {errors.phoneWhatsapp && (
                      <motion.p role="alert" className="mt-2 text-sm page-error"
                        animate={paused ? {} : {x:[0,-M.distance.magneticPx,M.distance.magneticPx,0]}}
                        transition={{duration:M.duration.micro}}>
                        {errors.phoneWhatsapp}
                      </motion.p>
                    )}
                  </div>

                  <div className={styles.floating}>
                    <input
                      id="contact-company"
                      type="text"
                      value={formState.company}
                      onChange={(e) => setFormState((p) => ({ ...p, company: e.target.value }))}
                      placeholder="Company name"
                      className="field"
                    />
                    <label
                      htmlFor="contact-company"
                      className="text-sm font-medium"
                    >
                      Company / Organization
                    </label>
                    {check('company')}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold page-ink mb-2">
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
                            aria-pressed={active} className="choice"
                          >
                            {budget}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold page-ink mb-2">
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
                            aria-pressed={active} className="choice"
                          >
                            {tl}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className={styles.floating}>
                    <textarea
                    id="contact-details" aria-invalid={Boolean(errors.projectDetails)}
                    rows={4}
                    value={formState.projectDetails}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, projectDetails: e.target.value }))
                    }
                    placeholder="What problem are you solving, who are the users, and do you have any must-have integrations?"
                    className="field"
                  />
                    <label
                    htmlFor="contact-details"
                    className="text-sm font-medium"
                  >
                    Project Summary *
                  </label>
                    {check('projectDetails')}
                  {errors.projectDetails && (
                    <motion.p role="alert" className="mt-2 text-sm page-error"
                        animate={paused ? {} : {x:[0,-M.distance.magneticPx,M.distance.magneticPx,0]}}
                        transition={{duration:M.duration.micro}}>
                      {errors.projectDetails}
                    </motion.p>
                  )}
                </div>

                <label className="flex items-center min-h-11 gap-2.5 text-sm ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.requestNda}
                    onChange={(e) => setFormState((p) => ({ ...p, requestNda: e.target.checked }))}
                    className="h-4 w-4 rounded border-white/25 accent-[#5931df]"
                  />
                  <span>Send me a mutual NDA before we talk</span>
                </label>

                <button
                  type="submit"
                  className="btn-primary w-full"
                >
                  Request Free Consultation &amp; Quote
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-5">
            <div className="panel p-6 sm:p-7 page-ink">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest accent">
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
                    <span className="font-mono text-xs font-semibold accent pt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold page-ink">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed ink">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="panel p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-sm font-semibold page-ink">Business Hours</p>
                  <p className="mt-0.5 text-xs ink">{SITE_INFO.businessHours}</p>
                  <p className="mt-0.5 font-mono text-[11px] muted">
                    {SITE_INFO.timezone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[var(--line)]">
                <MapPin className="h-5 w-5 accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-sm font-semibold page-ink">Visit Us in Dhaka</p>
                  <p className="mt-0.5 text-xs leading-relaxed ink">
                    {SITE_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[var(--line)]">
                <ShieldCheck className="h-5 w-5 page-good shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-sm font-semibold page-ink">
                    100% Source Code Ownership
                  </p>
                  <p className="mt-0.5 text-xs ink">
                    Every custom build ships directly to your repository and hosting accounts.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap max-w-[792px]">
          <h2 className="text-center title mb-8">
            Before you reach out
          </h2>
          <FaqAccordion items={CONTACT_FAQS} defaultOpenIndex={0} />
        </div>
      </section>
    </div>
  );
}
