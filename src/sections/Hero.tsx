'use client';

import Link from 'next/link';
import { useRef } from 'react';
import {
  CodeXml, Bot, Layers3, ArrowDown, ArrowRight, ArrowUpRight, ShieldCheck, MessageSquareText,
  CircleCheck, Diamond, Flower2, HeartPulse, Sun, Leaf, Shirt,
} from 'lucide-react';
import { HeroProductCollage } from '@/components/InteractiveWidgets';
import { HeroScene } from '@/three/HeroScene';
import { HOME } from '@/content/home';
import { CLIENT_LOGOS } from '@/content/site';
import { MOTION_CONFIG as M, HOME_MOTION as H, media } from '@/motion/config';
import { useGSAP, gsap } from '@/motion/gsapSetup';
import { useMotionPaused } from '@/motion/preferences';
import { MagneticLink } from './MagneticLink';
import './hero.css';

const data = HOME.hero;
const assurances = [CircleCheck, ShieldCheck, MessageSquareText];
const emblems = [Leaf, Diamond, Flower2, Sun, HeartPulse, Shirt];

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const paused = useMotionPaused();
  const entered = useRef(false);
  useGSAP(() => {
    // Late hydration must never hide content the visitor is already reading.
    const paint = performance.getEntriesByName('first-contentful-paint')[0];
    if (paint && performance.now() - paint.startTime > M.duration.micro * 1000) return;
    if (paused || entered.current || window.scrollY > (hero.current?.clientHeight ?? 0)) return;
    const mm = gsap.matchMedia();
    mm.add(media.motion, () => {
      const timeline = gsap.timeline({
        defaults: { ease: M.ease.gsap, duration: M.duration.reveal, clearProps: 'opacity,transform' },
        onComplete() { entered.current = true; },
      });
      timeline
        .from('.hero-line > span', { yPercent: H.hero.enter, stagger: M.stagger.relaxed }, 0)
        .from('.hero-art', { opacity: H.step.fade, scale: H.hero.scale, duration: M.duration.section }, 0)
        .from('.hero-intro', { y: M.distance.parallaxSlow, opacity: H.step.fade }, H.hero.introDelay)
        .from('.hero-actions > div', { y: M.distance.parallaxSlow, opacity: 0, stagger: M.stagger.normal }, H.hero.buttonsDelay)
        .from('.hero-badges > li', { y: M.distance.magneticPx, opacity: 0, stagger: M.stagger.normal }, H.hero.badgesDelay);
    });
    return () => mm.revert();
  }, { scope: hero, dependencies: [paused], revertOnUpdate: true });

  return (
    <>
      <section className="lab-hero" data-hero ref={hero} id="home">
        <div className="wrap hero-layout">
          <div className="hero-text">
            <p className="eyebrow">{data.label}</p>
            <h1>{data.title.map((line,i) =>
              <span key={line} className="hero-line"><span>{line}</span>{i + 1 < data.title.length && ' '}</span>
            )}</h1>
            <p className="hero-intro">{data.intro}</p>
            <div className="hero-actions">
              <div><MagneticLink href="/contact">{data.primary}<ArrowRight /></MagneticLink></div>
              <div><MagneticLink secondary href="/work">{data.secondary}<ArrowUpRight /></MagneticLink></div>
            </div>
            <ul className="hero-badges">
              {data.highlights.map((text, i) => {
                const Icon = assurances[i];
                return <li key={text}><Icon size={16} aria-hidden/>{text}</li>;
              })}
            </ul>
          </div>
          <div className="hero-preview">
            <div className="hero-orbit">
              <div className="hero-art" aria-hidden="true"><HeroScene/></div>
              <div className="hero-float">
                <Link prefetch={false} href="/services/custom-web-applications" aria-label={data.apps}><CodeXml/><span>{data.apps}</span></Link>
                <Link prefetch={false} href="/services/erp-software" aria-label={data.erp}><Layers3/><span>{data.erp}</span></Link>
                <Link prefetch={false} href="/services/ai-chatbots" aria-label={data.ai}><Bot/><span>{data.ai}</span></Link>
              </div>
            </div>
          </div>
          <a href="#clients" className="hero-scroll" aria-label={data.scroll}><ArrowDown strokeWidth={1.5} size={20}/></a>
        </div>
      </section>
      <div className="client-belt" id="clients">
        <div className="wrap">
          <p className="font-mono">{data.trusted}</p>
          <div className="trust-channels">
            {[0, 1].map(row => (
              <div className="trust-track" key={row} aria-hidden={row === 1}>
                <ul>
                  {CLIENT_LOGOS.map((_, i) => {
                    const index = (i + row * 3) % CLIENT_LOGOS.length;
                    const Icon = emblems[index];
                    const logo = CLIENT_LOGOS[index];
                    return <li key={logo} className={'brand-' + index}><Icon aria-hidden size={26} strokeWidth={1.8}/>{logo}</li>;
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export function ProductPreview() {
  return <section className="wrap home-block product-preview" aria-labelledby="demo-title">
    <div className="home-heading">
      <p className="eyebrow">{HOME.preview.label}</p>
      <h2 className="home-title" id="demo-title">{HOME.preview.title}</h2>
      <p className="home-description">{HOME.preview.intro}</p>
      <MagneticLink href="/contact">{HOME.demo}<ArrowRight/></MagneticLink>
    </div>
    <div data-batch><HeroProductCollage/></div>
  </section>;
}
