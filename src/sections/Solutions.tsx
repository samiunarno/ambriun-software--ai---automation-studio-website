import { Constellation } from '@/three/Constellation';
import Link from 'next/link';
import { useRef, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, Bot, Check, CheckCircle2, MessageSquareText, Zap,
  Database, Globe, AppWindow, Smartphone, Workflow, Users, MessagesSquare,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HOME, NAV } from '@/content/home';
import { SERVICES, type ServiceOffering } from '@/content/services';
import { INDUSTRY_SOLUTIONS } from '@/content/site';
import { useMotionPaused } from '@/motion/preferences';
import { useCardTilt } from '@/motion/hooks';
import { MOTION_CONFIG as M, HOME_MOTION as H } from '@/motion/config';
import {
  AiShopBotWidget, ErpInventoryMockup, HrmPayrollMockup,
  BentoChatbotPreview, BentoErpFlow,
} from '@/components/InteractiveWidgets';
import { MagneticLink } from './MagneticLink';

export function Heading({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <div className="home-heading">
      <p className="eyebrow">{label}</p>
      <h2 className="home-title">{title}</h2>
      {intro && <p className="home-description">{intro}</p>}
    </div>
  );
}

export function Checks({ items }: { items: readonly string[] }) {
  return (
    <ul className="home-checks">
      {items.map(item => <li key={item}><Check aria-hidden size={17}/>{item}</li>)}
    </ul>
  );
}

const icons = [Database, Globe, AppWindow, Smartphone, Workflow, Users, MessagesSquare];

function Service({ item, i }: { item: ServiceOffering; i: number }) {
  const tilt = useCardTilt<HTMLAnchorElement>(H.hover.tilt);
  const erp = item.slug === 'erp-software';
  const chat = item.slug === 'ai-chatbots';
  const Icon = icons[i];
  return (
    <li className={erp ? 'spot-erp' : chat ? 'spot-ai' : ''} data-batch>
      <Link className="offering panel" href={`/services/${item.slug}`} ref={tilt}>
        <div className="offering-info">
          <div className="offering-row font-mono">
            <span>{erp ? HOME.services.erp : chat ? HOME.services.chat : item.index}</span>
            <span>{NAV.from} {item.startingPrice}</span>
          </div>
          <div className="offering-icon" aria-hidden><Icon/><div data-accent={i}/></div>
          <h3 className="home-subtitle">{item.title}</h3>
          <p>{item.bentoDescription}</p>
          <span className="offer-tags font-mono">{item.bentoTags.join(' · ')}</span>
          {erp && <BentoErpFlow/>}
          <span className="inline-action">{HOME.services.more} <ArrowRight size={17}/></span>
        </div>
        {chat && <BentoChatbotPreview/>}
      </Link>
    </li>
  );
}

export function Services() {
  return (
    <section className="home-block wrap" id="services">
      <div className="home-split service-intro">
        <Heading {...HOME.services}/>
        <div className="service-demo"><Constellation/></div>
      </div>
      <ul className="offerings">
        {SERVICES.map((item, i) => <Service key={item.slug} item={item} i={i}/>)}
      </ul>
    </section>
  );
}

const features = [Zap, CheckCircle2, Bot, MessageSquareText];
function AiSolutions() {
  const { ai } = HOME;
  return (
    <section id="ai" className="home-block home-tint">
      <div className="wrap home-split">
        <div>
          <Heading {...ai}/>
          <ul className="ai-features">
            {ai.features.map(({ title, detail }, i) => {
              const Icon = features[i];
              return (
                <li key={title}>
                  <Icon size={20} aria-hidden />
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </li>
              );
            })}
          </ul>
          <MagneticLink href="/services/ai-chatbots">{ai.action}<ArrowRight/></MagneticLink>
        </div>
        <div className="ai-demo">
          <i data-glow aria-hidden/>
          <AiShopBotWidget />
          <div className="ai-stats">
            {ai.stats.map(([value, label]) => <div key={label}><b>{value}</b>{label}</div>)}
            <small className="font-mono">{ai.sample}</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Solutions() {
  const [active, setActive] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const { industries } = HOME;
  const item = INDUSTRY_SOLUTIONS[active];
  const paused = useMotionPaused();

  function navigate(event: React.KeyboardEvent<HTMLDivElement>) {
    const n = INDUSTRY_SOLUTIONS.length;
    const next: Record<string, number> = {
      ArrowLeft: (active + n - 1) % n, ArrowRight: (active + 1) % n, Home: 0, End: n - 1,
    };
    if (!(event.key in next)) return;
    event.preventDefault();
    setActive(next[event.key]);
    tabs.current?.querySelectorAll('button')[next[event.key]].focus();
  }

  return (
    <>
      <AiSolutions/>
      <section id="industries" className="home-block wrap">
        <Heading {...industries}/>
        <div className="industry-tabs" role="tablist" aria-label={industries.tabs} onKeyDown={navigate} ref={tabs}>
          {INDUSTRY_SOLUTIONS.map((option, i) => (
            <button key={option.id} id={option.id} role="tab" aria-selected={i === active}
              tabIndex={i === active ? 0 : -1} aria-controls="industry" onClick={() => setActive(i)}>
              {active === i && <motion.span layoutId={paused ? undefined : 'industry-tab'} transition={M.spring.snappy}/>}
              {option.name}
            </button>
          ))}
        </div>
        <div className="panel industry-panel" id="industry" role="tabpanel" aria-labelledby={item.id}>
          <AnimatePresence initial={false}>
            <motion.div layout={paused ? false : "position"} key={item.id} className="home-split" initial={paused ? false : { opacity: 0, y: M.distance.magneticPx }}
              animate={{ opacity: 1, y: 0 }} transition={{ duration: M.duration.micro, ease: M.ease.framer }}>
              <div>
                <p className="font-mono">{item.name}</p>
                <h3 className="home-subtitle">{item.headline}</h3>
                <p className="home-description">{item.description}</p>
                <Checks items={item.bullets}/>
                <Link href={`/contact?need=${encodeURIComponent(item.name)}`} className="btn-primary">
                  {item.ctaLabel}<ArrowRight/>
                </Link>
              </div>
              <div className="industry-stack">
                <div className="industry-map"><Constellation selected={item.stackItems.map(card => card.slug)}/></div>
                <h4>{industries.stack}</h4>
                {item.stackItems.map(card => (
                  <Link key={card.slug} href={`/services/${card.slug}`}>
                    <div><strong>{card.title}</strong><p>{card.subtitle}</p></div>
                    <ArrowUpRight size={20}/>
                  </Link>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}

export function Products() {
  return (
    <div className="wrap home-products">
      {[HOME.erp, HOME.hrm].map((item, i) => (
        <section id={i ? 'hrm' : 'erp'} key={item.label} className="product-slot">
          <div className="home-split panel product">
            <div>
              <Heading {...item}/>
              <Checks items={item.features}/>
              <div className="product-actions">
                <Link className="btn-primary" href={item.demo}>{HOME.demo}<ArrowRight/></Link>
                <Link href={item.href} className="inline-action">{item.action}<ArrowUpRight size={17}/></Link>
              </div>
            </div>
            <div>{i ? <HrmPayrollMockup/> : <ErpInventoryMockup/>}</div>
          </div>
        </section>
      ))}
    </div>
  );
}
