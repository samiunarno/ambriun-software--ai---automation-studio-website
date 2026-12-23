'use client';

import { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { animate, inView } from 'motion';
import { motionTokens as t } from '@/motion/config';

export default function MotionLayer() {
  const {scrollYProgress} = useScroll();
  const progress = useSpring(scrollYProgress, t.spring);
  useEffect(() => {
    const main = document.querySelector('main');
    if (!main) return;
    const running = new Set<ReturnType<typeof animate>>();
    function reveal(el: Element, delay = 0, duration = t.duration.reveal) {
      const animation = animate(el, {opacity: [.65, 1], transform: [`translateY(${t.lift}px)`, 'none']},
        {duration, delay, ease: t.ease});
      running.add(animation);
      animation.then(() => running.delete(animation));
    }
    // Keep the server-rendered content visible even when the motion chunk arrives late.
    const title = main.querySelector('h1');
    if (title && !title.closest('#studio') && window.scrollY < 100) reveal(title, 0, t.duration.route);
    const stop = inView(main.querySelectorAll('h2, [data-enter]'), el => {
      const order = Number(el.getAttribute('data-enter')) || 0;
      reveal(el, (order % 3) * t.stagger);
    }, {margin:'0px 0px -4% 0px'});
    const changes = new MutationObserver(records => {
      for (const record of records) {
        if (record.target instanceof Element) reveal(record.target, 0, t.duration.route);
      }
    });
    changes.observe(main, {subtree: true, attributeFilter: ['data-change']});
    const trace = inView(main.querySelectorAll('[data-trace]'), el => {
      const line = animate(el, {strokeDasharray: ['0 1', '1 1']}, {duration: t.duration.reveal, ease: t.ease});
      running.add(line);
      line.then(() => running.delete(line));
    });
    function toggle(e: Event) {
      const details = e.target;
      if (details instanceof HTMLDetailsElement && details.open && details.lastElementChild) {
        reveal(details.lastElementChild, 0, t.duration.feedback);
      }
    }
    main.addEventListener('toggle', toggle, true);
    return () => {
      main.removeEventListener('toggle', toggle, true);
      stop();
      changes.disconnect();
      trace();
      running.forEach(animation => animation.cancel());
    };
  }, []);
  return <motion.div aria-hidden className="reading-progress" style={{scaleX: progress}} />;
}
