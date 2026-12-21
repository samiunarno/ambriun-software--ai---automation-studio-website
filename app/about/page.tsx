import { StudioImage } from '@/components/StudioImage';
import '@/layouts/interior.css';
import '@/layouts/about.css';
import { MemberDirectory } from '@/components/MemberDirectory';
import { ArrowDown, ArrowDownRight, Aperture, Compass, MapPin } from 'lucide-react';
import { aboutControls } from '@/content/pages';
import type { Metadata } from 'next';
import { AboutStory, ValueCard } from '@/components/AboutStory';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { CtaBanner } from '@/components/CtaBanner';
import {
  COMPANY_MILESTONES,
  COMPANY_VALUES,
  HOME_STATS,
} from '@/content/site';

export const metadata: Metadata = {
  title: 'About Us — Ambriun',
  description:
    'Meet the engineering team behind Ambriun in Dhaka, Bangladesh—founded in April 2025 with 54+ delivered projects.',
};

export default function AboutPage() {
  return (
    <div className="interior about-page">
      <section className="about-intro">
        <div className="wrap">
          <p className="eyebrow">About Ambriun</p>
          <h1>Started at the back of the class.{' '}
            <span>Built for businesses that move.</span>
          </h1>
          <div className="about-links">
            <a href="#team" className="btn-primary">{aboutControls.team}<ArrowDownRight size={18}/></a>
            <a href="#journey" className="btn-secondary">{aboutControls.journey}<ArrowDown size={18}/></a>
          </div>
          <figure data-image-reveal className="studio-photo">
            <StudioImage src="/images/about-team.jpg" alt="Ambriun engineering and product studio team in Dhaka"
              fetchPriority="high" className="h-full w-full object-cover" />
            <figcaption><MapPin size={16}/>Dhaka, Bangladesh</figcaption>
          </figure>
          <div className="studio-intro">
            <p className="lead">
              Founded in April 2025 with a single PC in Dhaka, Ambriun grew out of a
              simple frustration: growing businesses were either stuck on broken spreadsheets or
              locked into overpriced generic tools.
            </p>
            <p className="lead">
              Today our 11+ member engineering and design team ships custom websites, mobile apps,
              tailored ERP and HRM suites, and Bangla + English AI assistants for ambitious teams
              across Bangladesh and internationally.
            </p>
          </div>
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
      <section data-about-story className="band relative about-purpose">
        <span aria-hidden data-story-progress className="absolute inset-x-0 top-0 h-px bg-violet-400" />
        <div className="wrap grid gap-6 md:grid-cols-2">
          <div data-story-panel className="purpose-panel">
            <Compass aria-hidden/>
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

          <div data-story-panel className="purpose-panel">
            <Aperture aria-hidden/>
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

      <section id="journey" className="band tint">
        <div className="wrap">
          <div className="max-w-3xl">
            <p className="eyebrow">
              Our Journey
            </p>
            <h2 data-reveal className="mt-4 title">
              Milestones along the way
            </h2>
          </div>

          <div className="milestones" data-journey>
            {COMPANY_MILESTONES.map((m) => (
              <div
                key={m.date}
                className="milestone"
              >
                <svg aria-hidden preserveAspectRatio="none" viewBox="0 0 2 100">
                  <path data-track d="M1,0 V100" stroke="var(--accent-glow)" strokeWidth="1" />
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
      <section className="band principles">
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

      <MemberDirectory/>

      <CtaBanner
        heading="Meet us in Dhaka or hop on a call"
        subheading="We reply within 1 business hour and send an itemised written plan within 48 hours."
        primaryLabel="Book a Free Consultation"
        primaryHref="/contact"
      />
    </div>
  );
}
