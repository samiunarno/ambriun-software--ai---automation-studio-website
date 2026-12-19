'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HOME } from '@/content/home';
import { HOMEPAGE_FAQS } from '@/content/site';
import { CtaBanner } from './CtaBanner';
import { FaqAccordion } from './FaqAccordion';
import { WorkGrid } from './WorkGrid';
import { Hero, ProductPreview } from '@/sections/Hero';
import { Heading, Services, Solutions, Products } from '@/sections/Solutions';
import { Showcase, Process, Technologies } from '@/sections/Expertise';
import { ClientStories, Engagement, Insights } from '@/sections/Stories';
import { useHomeScroll } from '@/sections/useHomeScroll';
import '@/sections/home.css';

export function HomeClient() {
  const home = useRef<HTMLDivElement>(null);
  useHomeScroll(home);
  return (
    <div className="lab-home" ref={home}>
      <Hero />
      <Services />
      <Solutions />
      <ProductPreview />
      <Products />
      <Showcase />
      <Process />
      <section className="home-block wrap" id="work">
        <Heading {...HOME.work} />
        <WorkGrid home />
        <div className="home-more">
          <Link className="btn-secondary" href="/work">{HOME.work.action}<ArrowRight /></Link>
        </div>
      </section>
      <Technologies />
      <ClientStories />
      <Engagement />
      <Insights />
      <section id="faq" className="home-block wrap home-faq">
        <div>
          <Heading {...HOME.faq} />
          <p className="home-description">{HOME.faq.prefix}{' '}
            <Link href="/contact" className="inline-action">{HOME.faq.action}</Link>{HOME.faq.suffix}
          </p>
        </div>
        <FaqAccordion items={HOMEPAGE_FAQS} />
      </section>
      <CtaBanner />
    </div>
  );
}
