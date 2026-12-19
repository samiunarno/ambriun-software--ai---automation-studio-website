'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ThemeToggle } from './ThemeToggle';
import { BrandMark } from './BrandMark';
import { SERVICE_DROPDOWN_ORDER, SERVICES } from '@/content/services';
import { NAV } from '@/content/home';
import { MOTION_CONFIG as M, HOME_MOTION as H, media } from '@/motion/config';
import { useGSAP, gsap, ScrollTrigger } from '@/motion/gsapSetup';
import { useMotionPaused } from '@/motion/preferences';
import './navigation.css';

const services = SERVICE_DROPDOWN_ORDER.flatMap(slug => {
  const item = SERVICES.find(s => s.slug === slug);
  return item ? [item] : [];
});

export function Navbar() {
  const pathname = usePathname() ?? '/';
  const [open, show] = useState(false);
  const [mobile, setMobile] = useState(false);
  const root = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const paused = useMotionPaused();

  function closeAll() {
    show(false);
    setMobile(false);
  }

  useEffect(closeAll, [pathname]);
  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!menu.current?.contains(event.target as Node)) show(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        show(false);
        button.current?.focus();
      }
    }
    window.addEventListener('keydown', escape);
    window.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      window.removeEventListener('keydown', escape);
      window.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  useEffect(() => {
    const screen = matchMedia('(min-width: 960px)');
    screen.addEventListener('change', closeAll);
    return () => screen.removeEventListener('change', closeAll);
  }, []);

  useEffect(() => {
    const node = dialog.current;
    if (!node || !mobile) return;
    node.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      node.close();
      document.body.style.overflow = overflow;
    };
  }, [mobile]);

  useGSAP(() => {
    const node = root.current;
    if (!node || paused || open || mobile) return;
    const mm = gsap.matchMedia();
    mm.add(media.motion, () => {
      const opts = { duration: H.header.slide, ease: M.ease.gsap };
      const hide = gsap.quickTo(node, 'yPercent', opts);
      const compact = gsap.quickTo('.nav-bg', 'scaleY', opts);
      const offset = gsap.quickTo('.nav-row', 'yPercent', opts);
      let last = window.scrollY;
      const reveal = () => hide(0);
      node.addEventListener('focusin', reveal);
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate(self) {
          const next = self.scroll();
          const shrink = next > H.header.collapseAt;
          if (shrink && Math.abs(next-last) < H.header.directionThreshold) return;
          hide(shrink && next > last && !node.matches(':focus-within') ? -100 : 0);
          compact(shrink ? 1 - H.header.compactPercent / 100 : 1);
          offset(shrink ? -H.header.compactPercent / 2 : 0);
          last = next;
        },
      });
      return () => node.removeEventListener('focusin', reveal);
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [paused, open, mobile], revertOnUpdate: true });

  const links = NAV.links.map(({ href, label }) => (
    <Link href={href} key={href} onClick={closeAll}
      aria-current={pathname === href || pathname.startsWith(href + '/') ? 'page' : undefined}>
      {label}
    </Link>
  ));
  const catalog = (compact = false) => services.map(item => (
    <Link href={`/services/${item.slug}`} key={item.slug} onClick={closeAll}
      aria-current={pathname === `/services/${item.slug}` ? 'page' : undefined}>
      <span>{item.title}</span><small>{compact ? item.startingPrice + '+' : NAV.from + ' ' + item.startingPrice}</small>
      {!compact && <p>{item.heroSubheading}</p>}
    </Link>
  ));

  return (
    <header className="lab-nav" ref={root}>
      <div className="nav-bg" />
      <div className="wrap nav-row">
        <Link href="/" aria-label={NAV.home} onClick={closeAll} className="nav-brand">
          <BrandMark variant="dark" />
        </Link>
        <nav className="nav-links" aria-label={NAV.primary}>
          <div ref={menu} className="nav-menu">
            <button aria-expanded={open} aria-controls={open ? 'service-menu' : undefined}
              className={pathname.startsWith('/services') ? 'current' : undefined}
              ref={button} onClick={() => show(!open)}>
              {NAV.services}
              <motion.span animate={{ rotate: open ? 180 : 0 }} transition={M.spring.snappy}>
                <ChevronDown size={15} />
              </motion.span>
            </button>
            <AnimatePresence>
              {open && (
                <motion.div id="service-menu" className="nav-dropdown panel" data-lenis-prevent
                  initial={{ opacity: 0, y: -M.distance.magneticPx }}
                  animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={M.spring.snappy}>
                  <div><span>{NAV.count}</span>
                    <Link href="/services" onClick={closeAll}>{NAV.all} <ArrowUpRight size={16}/></Link>
                  </div>
                  <div className="nav-catalog">{catalog()}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {links}
        </nav>
        <div className="nav-tools">
          <ThemeToggle/>
          <Link className="nav-quote btn-primary" href="/contact" onClick={closeAll}>
            {NAV.quote}<ArrowUpRight strokeWidth={1.8}/>
          </Link>
          <button aria-label={NAV.show} aria-expanded={mobile} aria-controls="mobile-menu"
            className="nav-toggle" onClick={() => setMobile(true)}>
            <Menu size={24} />
          </button>
        </div>
      </div>
      <dialog id="mobile-menu" data-lenis-prevent ref={dialog} aria-label={NAV.primary}
        onCancel={closeAll}>
        {mobile && (
          <motion.nav className="wrap nav-mobile" aria-label={NAV.primary}
            initial="enter" animate="visible" variants={{
              visible: { transition: { staggerChildren: paused ? 0 : M.stagger.normal } },
            }}>
            <div className="nav-mobile-top">
              <Link href="/" aria-label={NAV.home} onClick={closeAll}><BrandMark variant="dark"/></Link>
              <ThemeToggle/>
              <button onClick={closeAll} aria-label={NAV.hide} className="nav-toggle"><X/></button>
            </div>
            {[
              <div key="links" className="nav-main-mobile">{links}</div>,
              <Link key="overview" className="nav-overview" href="/services" onClick={closeAll}>
                {NAV.overview} <ArrowUpRight size={18}/>
              </Link>,
              ...catalog(true),
              <Link key="quote" className="btn-primary" href="/contact" onClick={closeAll}>
                {NAV.quote}<ArrowUpRight size={18}/>
              </Link>,
            ].map((child, i) => (
              <motion.div key={i} variants={{
                enter: { opacity: 0, y: paused ? 0 : M.distance.magneticPx },
                visible: { opacity: 1, y: 0, transition: M.spring.snappy },
              }}>{child}</motion.div>
            ))}
          </motion.nav>
        )}
      </dialog>
    </header>
  );
}
