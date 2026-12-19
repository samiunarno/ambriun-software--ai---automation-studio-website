'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_INFO } from '@/content/site';
import { ParticleAccent } from '@/three/ParticleAccent';
import { CTA } from '@/content/home';
import { MagneticLink } from '@/sections/MagneticLink';
import { MOTION_CONFIG as M } from '@/motion/config';
import { useScrollDeferred } from '@/motion/preferences';
import { gsap, useGSAP, SplitText } from '@/motion/gsapSetup';
import './footer.css';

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
  heading = CTA.heading, subheading = CTA.subheading, primaryLabel = CTA.primaryLabel,
  primaryHref = '/contact', secondaryLabel, secondaryHref, showWhatsApp = true,
}: CtaBannerProps) {
  const scope = useRef<HTMLElement>(null);
  const paused = useScrollDeferred(scope);
  useGSAP(() => {
    if (paused || !scope.current) return;
    const split = SplitText.create('.lab-cta h2', {
      type: 'lines', mask: 'lines', autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, { yPercent: 100, duration: M.duration.reveal, stagger: M.stagger.normal,
          ease: M.ease.gsap, scrollTrigger: { trigger: scope.current, start: M.scroll.start, once: true } });
      },
    });
    return () => split.revert();
  }, { scope, dependencies: [paused, heading], revertOnUpdate: true });
  return (
    <>
      <section className="lab-cta" data-cta ref={scope}>
        <div className="wrap">
          <div>
            <h2>{heading}</h2>
            <p>{subheading}</p>
            <div className="cta-actions">
              <MagneticLink href={primaryHref}>{primaryLabel}<ArrowRight/></MagneticLink>
              {secondaryLabel && secondaryHref ? (
                <Link href={secondaryHref} className="btn-secondary">{secondaryLabel}</Link>
              ) : showWhatsApp && (
                <a href={SITE_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <MessageCircle/>{CTA.whatsapp}
                </a>
              )}
            </div>
          </div>
          <div className="cta-art" aria-hidden><ParticleAccent/></div>
        </div>
      </section>
    </>
  );
}
