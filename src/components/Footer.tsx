'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUp, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_INFO as site } from '@/content/site';
import { FOOTER as data, NAV } from '@/content/home';
import { validateNewsletterEmail } from '@/lib/validation';
import { MOTION_CONFIG as M } from '@/motion/config';
import { useScrollDeferred } from '@/motion/preferences';
import { gsap, useGSAP } from '@/motion/gsapSetup';
import './footer.css';

function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'error' | 'success'; message: string }>({
    type: 'idle',
    message: '',
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateNewsletterEmail(email);
    if (!check.valid) {
      setStatus({ type: 'error', message: check.error ?? data.invalid });
      return;
    }
    setStatus({ type: 'success', message: data.ready });
    setEmail('');
  };

  return (
    <form className="lab-newsletter" onSubmit={handleSubscribe} noValidate>
      <label htmlFor="newsletter-email">{data.newsletter}</label>
      <div>
        <input type="email" value={email} id="newsletter-email" autoComplete="email"
          placeholder={data.placeholder} aria-label={data.emailLabel}
          aria-invalid={status.type === 'error'} aria-describedby="newsletter-result"
          onChange={event => { setEmail(event.target.value); if (status.type !== 'idle') setStatus({ type: 'idle', message: '' }); }} />
        <button className="btn-secondary">{data.subscribe}<ArrowRight/></button>
      </div>
      <p role="status" id="newsletter-result">{status.message}</p>
    </form>
  );
}

export function Footer() {
  const footer = useRef<HTMLElement>(null);
  const paused = useScrollDeferred(footer);
  useGSAP(() => {
    if (paused || !footer.current) return;
    const title = footer.current.querySelector('.footer-display');
    if (!title) return;
    gsap.from(title, { y: M.distance.revealY, opacity: 0, duration: M.duration.reveal, ease: M.ease.gsap,
      scrollTrigger: { trigger: title, start: 'top 98%', once: true } });
  }, { scope: footer, dependencies: [paused], revertOnUpdate: true });

  return (
    <footer className="lab-footer" ref={footer}>
      <div className="wrap">
        <div className="footer-columns">
          <div className="footer-brand">
            <Link href="/" aria-label={NAV.home}><BrandMark variant="dark"/></Link>
            <p>{site.subtitle}</p>
            <Newsletter />
            <div className="footer-social">
              {(Object.keys(site.socials) as (keyof typeof site.socials)[]).map(key =>
                <a key={key} href={site.socials[key]} target="_blank" rel="noopener noreferrer">{data.social[key]}</a>
              )}
            </div>
          </div>
          <div>
            <h2>{NAV.services}</h2>
            <ul>{data.services.map(({ label, href }) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}</ul>
          </div>
          <div>
            <h2>{data.company}</h2>
            <ul>
              {NAV.links.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}
              <li><Link href="/services">{NAV.all}</Link></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h2>{data.contact}</h2>
            <ul>
              <li><a href={site.phoneHref}><Phone/>{site.phoneDisplay}</a></li>
              <li><a href={site.emailHref}><Mail/>{site.email}</a></li>
              <li><MapPin/>{site.address}</li>
            </ul>
          </div>
        </div>
        <div className="footer-display" aria-hidden>{site.shortMark}</div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {site.brandName}. {data.rights}</p>
          <a href="#main" className="back-top">{data.top}<ArrowUp aria-hidden size={16}/></a>
          <p>{data.origin}</p>
        </div>
      </div>
      <a className="floating-chat" href={site.whatsappHref} target="_blank" rel="noopener noreferrer"
        aria-label={data.chat}>
        <MessageCircle aria-hidden size={20}/><span>{data.chat}</span>
      </a>
    </footer>
  );
}
