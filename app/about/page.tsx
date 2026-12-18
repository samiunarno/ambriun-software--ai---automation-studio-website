import type { Metadata } from 'next';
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
    <div className="bg-white text-[#0F172A]">
      <section className="border-b border-black/5 bg-white grid-backdrop-light py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              About Backbenchers Lab
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#0F172A]">
              Started at the back of the class. Built for businesses that move.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569]">
              Founded in April 2025 with a single PC in Dhaka, Backbenchers Lab grew out of a
              simple frustration: growing businesses were either stuck on broken spreadsheets or
              locked into overpriced generic tools.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Today our 11+ member engineering and design team ships custom websites, mobile apps,
              tailored ERP and HRM suites, and Bangla + English AI assistants for ambitious teams
              across Bangladesh and internationally.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#0F172A] aspect-[4/3] shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
              <img
                src="/images/about-team.jpg"
                alt="Backbenchers Lab engineering and product studio team in Dhaka"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#FFF8F3] border-b border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {HOME_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-black/10 bg-white px-5 py-6 text-center shadow-xs"
              >
                <p className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#475569]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-b border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-black/10 bg-[#FFFDFB] p-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              Our Mission
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0F172A]">
              Give growing companies software that matches how they actually operate
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475569]">
              Instead of forcing local manufacturers, apparel brands and service teams into rigid
              foreign SaaS subscriptions, we build fast, transparent systems you own outright.
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-[#0A0A0A] p-8 text-white">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FD7705]">
              Our Vision
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              Engineering better ways to work across Bangladesh &amp; beyond
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A3A3A3]">
              Pair rock-solid backend engineering (Go, Next.js, Laravel, Flutter) with practical
              bilingual AI automation so teams spend energy on growth instead of repetitive data
              entry.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FFFDFB] border-b border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              Our Journey
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              Milestones along the way
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_MILESTONES.map((m) => (
              <div
                key={m.date}
                className="rounded-2xl border border-black/10 bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#FC5200]">{m.date}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A]">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{m.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-b border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              What Guides Us
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              How we work with every client
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_VALUES.map((val) => (
              <div
                key={val.num}
                className="rounded-2xl border border-black/10 bg-[#FFF8F3] p-6"
              >
                <span className="font-mono text-xs font-bold text-[#FC5200]">{val.num}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A]">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{val.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FFFDFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              Leadership &amp; Engineering
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              The people behind the work
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl border border-black/10 bg-white p-6 flex items-center gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] font-display text-sm font-bold text-white">
                  {member.initials}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#0F172A]">{member.name}</h3>
                  <p className="mt-0.5 text-xs font-medium text-[#475569]">{member.role}</p>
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
