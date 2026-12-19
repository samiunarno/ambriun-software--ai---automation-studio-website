import { StudioImage } from '@/components/StudioImage';
import '@/layouts/interior.css';
import type { Metadata } from 'next';
import { AboutStory, ValueCard } from '@/components/AboutStory';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { CtaBanner } from '@/components/CtaBanner';
import {
  COMPANY_MILESTONES,
  COMPANY_VALUES,
  HOME_STATS,
  TEAM_MEMBERS,
} from '@/content/site';

export const metadata: Metadata = {
  title: 'About Us — Backbenchers Lab',
  description:
    'Meet the engineering team behind Backbenchers Lab in Dhaka, Bangladesh—founded in April 2025 with 54+ delivered projects.',
};

export default function AboutPage() {
  return (
    <div className="interior">
      <section className="mast">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <p className="eyebrow">
              About Backbenchers Lab
            </p>
            <h1 className="detail-title">
              Started at the back of the class. Built for businesses that move.
            </h1>
            <p className="lead">
              Founded in April 2025 with a single PC in Dhaka, Backbenchers Lab grew out of a
              simple frustration: growing businesses were either stuck on broken spreadsheets or
              locked into overpriced generic tools.
            </p>
            <p className="mt-4 text-base leading-relaxed ink">
              Today our 11+ member engineering and design team ships custom websites, mobile apps,
              tailored ERP and HRM suites, and Bangla + English AI assistants for ambitious teams
              across Bangladesh and internationally.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div data-image-reveal className="overflow-hidden rounded-2xl border border-[var(--line)] page-surface aspect-square md:aspect-[4/3] lg:aspect-square">
              <StudioImage
                src="/images/about-team.jpg"
                alt="Backbenchers Lab engineering and product studio team in Dhaka"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <dl className="numbers">
            {HOME_STATS.map(stat => (
              <div key={stat.label}>
                <dt><AnimatedCounter value={stat.value} suffix={stat.suffix} /></dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <AboutStory>
      <section data-about-story className="band relative">
        <span aria-hidden data-story-progress className="absolute inset-x-0 top-0 h-px bg-blue-400" />
        <div className="wrap grid gap-6 md:grid-cols-2">
          <div data-story-panel className="py-4 md:pr-12">
            <p className="eyebrow">
              Our Mission
            </p>
            <h2 className="mt-6 text-3xl sm:text-4xl font-medium tracking-tight text-balance">
              Give growing companies software that matches how they actually operate
            </h2>
            <p className="mt-3 text-base leading-relaxed ink">
              Instead of forcing local manufacturers, apparel brands and service teams into rigid
              foreign SaaS subscriptions, we build fast, transparent systems you own outright.
            </p>
          </div>

          <div data-story-panel className="py-4 lg:border-l lg:border-[var(--line)] lg:pl-16">
            <p className="eyebrow">
              Our Vision
            </p>
            <h2 className="mt-6 text-3xl sm:text-4xl font-medium tracking-tight text-balance">
              Engineering better ways to work across Bangladesh &amp; beyond
            </h2>
            <p className="mt-3 text-base leading-relaxed ink">
              Pair rock-solid backend engineering (Go, Next.js, Laravel, Flutter) with practical
              bilingual AI automation so teams spend energy on growth instead of repetitive data
              entry.
            </p>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <div className="max-w-3xl">
            <p className="eyebrow">
              Our Journey
            </p>
            <h2 data-reveal className="mt-4 title">
              Milestones along the way
            </h2>
          </div>

          <div className="mt-12 timeline" data-journey>
            {COMPANY_MILESTONES.map((m) => (
              <div
                key={m.date}
                className="flex flex-col justify-between"
              >
                <svg aria-hidden preserveAspectRatio="none" viewBox="0 0 100 2" className="absolute -top-0.5 left-0 h-0.5 w-full">
                  <path data-track d="M0,1 H100" stroke="var(--blue-glow)" strokeWidth="1" />
                </svg>
                <div>
                  <span className="font-mono text-xs font-semibold accent">{m.date}</span>
                  <h3 className="mt-2 font-display text-lg font-semibold page-ink">{m.title}</h3>
                  <p className="mt-2 text-base leading-relaxed ink">{m.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      </AboutStory>
      <section className="band">
        <div className="wrap">
          <div className="max-w-3xl">
            <p className="eyebrow">
              What Guides Us
            </p>
            <h2 data-reveal className="mt-4 title">
              How we work with every client
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_VALUES.map((val) => (
              <ValueCard key={val.num} value={val}/>
            ))}
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <div className="max-w-3xl">
            <p className="eyebrow">
              Leadership &amp; Engineering
            </p>
            <h2 data-reveal className="mt-4 title">
              The people behind the work
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="py-5 border-t border-[var(--line)] flex items-center gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl page-surface font-display text-sm font-semibold page-ink">
                  {member.initials}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold page-ink">{member.name}</h3>
                  <p className="mt-0.5 text-xs font-medium ink">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Meet us in Dhaka or hop on a call"
        subheading="We reply within 1 business hour and send an itemised written plan within 48 hours."
        primaryLabel="Book a Free Consultation"
        primaryHref="/contact"
      />
    </div>
  );
}
