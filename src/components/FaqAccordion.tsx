'use client';

import { useId, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { MOTION_CONFIG as M } from '@/motion/config';
import { useMotionPaused } from '@/motion/preferences';
import './footer.css';

export interface FaqItem { question: string; answer: string }
interface FaqAccordionProps { items: FaqItem[]; defaultOpenIndex?: number | null }

export function FaqAccordion({ items, defaultOpenIndex = 0 }: FaqAccordionProps) {
  const [active, setActive] = useState(defaultOpenIndex);
  const paused = useMotionPaused();
  const id = useId();
  return (
    <LayoutGroup id={id}>
      <div className="lab-accordion">
        {items.map((item, i) => {
          const open = active === i;
          return (
            <motion.div key={item.question} layout={paused ? false : 'position'} transition={M.spring.snappy}>
              <button onClick={() => setActive(open ? null : i)}
                aria-expanded={open} aria-controls={id + i}>
                {item.question}
                <span className="accordion-symbol" aria-hidden>
                  <motion.i initial={false} animate={{ rotate: open ? 0 : 90 }} transition={paused ? { duration: 0 } : M.spring.snappy}/>
                </span>
              </button>
              <div id={id + i} hidden={!open}>
                <AnimatePresence initial={false}>
                  {open && <motion.p initial={paused ? false : { opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ duration: M.duration.micro }}>{item.answer}</motion.p>}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
