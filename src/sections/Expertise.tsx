import { ParticleAccent } from '@/three/ParticleAccent';
import { HOME } from '@/content/home';
import { HOME_STATS, PROCESS_STEPS, TECH_ROW_1, TECH_ROW_2, WHY_CARDS } from '@/content/site';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { TechLogoBadge } from '@/components/TechLogoSvg';
import { motion } from 'motion/react';
import { MOTION_CONFIG as M, HOME_MOTION as H } from '@/motion/config';
import { useMotionPaused } from '@/motion/preferences';
import { Heading } from './Solutions';

export function Showcase() {
  const paused = useMotionPaused();
  return (
    <>
      <section className="home-block home-tint" id="why">
        <div className="wrap">
          <Heading {...HOME.why}/>
          <div className="why-grid">
            {WHY_CARDS.map(card => (
              <div key={card.num} data-batch>
                <motion.article className="panel" whileHover={paused ? {} : { y: -H.hover.lift }} transition={M.spring.snappy}>
                <span className="font-mono">{card.num}</span>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.detail}</p>
                </div>
                </motion.article>
              </div>
            ))}
          </div>
        </div>
      </section>
      <dl className="wrap stat-row">
        {HOME_STATS.map(stat => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd><AnimatedCounter value={stat.value} suffix={stat.suffix}/></dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export function Process() {
  return (
    <section className="home-block wrap" id="process">
      <div className="process-frame" data-showcase>
        <div className="process-intro">
          <Heading {...HOME.process}/>
          <div className="process-art" aria-hidden><ParticleAccent process/></div>
        </div>
        <div className="process-channel">
          <div className="process-track">
            <svg className="process-route" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden>
              <path id="roadmap" fill="none" stroke="currentColor" strokeWidth="2"
                d="M0 20 H80 C130 -2 150 42 200 20 H280 C330 -2 350 42 400 20 H480 C530 -2 550 42 600 20 H680 C730 -2 750 42 800 20 H880 C930 -2 950 42 1000 20 H1200"/>
              <circle cx="0" cy="0" r="4" fill="#91cdff"/>
            </svg>
            <ol>
              {PROCESS_STEPS.map(step => (
                <li key={step.step}>
                  <span className="font-mono">{step.step}</span>
                  <h3 className="home-subtitle">{step.title}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Technologies() {
  return (
    <section id="technologies" className="home-block home-tint home-tech">
      <div className="wrap"><Heading {...HOME.tech}/></div>
      {[TECH_ROW_1, TECH_ROW_2].map((row, i) => (
        <div key={row[0]} className="tech-channel">
          <div className="tech-track" data-belt={i}>
            <ul>
              {row.map(tech => <li key={tech}><TechLogoBadge name={tech} />{tech}</li>)}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
}
