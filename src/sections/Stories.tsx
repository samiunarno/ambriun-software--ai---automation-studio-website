import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Quote, Globe2, Users, Database } from 'lucide-react';
import { useMotionPaused, useScrollDeferred } from '@/motion/preferences';
import { Draggable, InertiaPlugin, gsap, useGSAP } from '@/motion/gsapSetup';
import { HOME_MOTION as H, MOTION_CONFIG as M } from '@/motion/config';
import { HOME } from '@/content/home';
import { TESTIMONIALS, ENGAGEMENT_MODELS } from '@/content/site';
import { StudioImage } from '@/components/StudioImage';
import { INSIGHTS } from '@/content/insights';
import { Checks, Heading } from './Solutions';

export function ClientStories() {
  const [index, setIndex] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const waiting = useScrollDeferred(frame);
  const track = useRef<HTMLDivElement>(null);
  const paused = useMotionPaused();
  const count = TESTIMONIALS.length;
  const pos = useRef(0);
  const go = useRef<(n: number) => void>(() => {});
  const { stories } = HOME;

  useGSAP((_, contextSafe) => {
    const node = track.current;
    const screen = frame.current;
    if (!node || !screen || !contextSafe || (waiting && !paused)) return;
    const width = () => screen.clientWidth;
    const snap = (value: number) => gsap.utils.clamp(1 - count, 0, Math.round(value / width())) * width();
    const select = (n: number) => { pos.current = n; setIndex(n); };
    const [drag] = Draggable.create(node, {
      type: 'x', bounds: screen, edgeResistance: H.story.dragResistance,
      inertia: !paused, maxDuration: H.story.inertiaMax, snap,
      onRelease() { InertiaPlugin.getByTarget(node)?.kill(); },
      onDragEnd() {
        if (paused || !this.isThrowing) go.current(-snap(this.x) / width());
      },
      onThrowComplete() { select(-snap(this.x) / width()); },
    });
    // Draggable restarts velocity tracking on press. Avoid retaining idle routes.
    InertiaPlugin.getByTarget(node)?.kill();
    go.current = contextSafe((i: number) => {
      const n = (i + count) % count;
      select(n);
      gsap.to(node, { x: -n * width(), duration: paused ? 0 : M.duration.reveal, ease: M.ease.gsap, overwrite: true,
        onComplete: () => { drag.update(); } });
    });
    const resize = new ResizeObserver(contextSafe(() => {
      gsap.set(node, { x: -pos.current * width() });
      drag.applyBounds(screen);
    }));
    resize.observe(screen);
    return () => {
      resize.disconnect();
      drag.kill();
      // Untracking velocity alone retains this element in GSAP's tracker registry.
      InertiaPlugin.getByTarget(node)?.kill();
      go.current = () => {};
    };
  }, { scope: frame, dependencies: [paused, waiting, count], revertOnUpdate: true });

  return (
    <section id="stories" className="home-block wrap home-split stories" aria-label={stories.label}
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          go.current(index + (event.key === 'ArrowRight' ? 1 : -1));
        }
      }}>
      <div>
        <Heading {...stories}/>
        <div className="story-nav">
          <button aria-label={stories.previous} onClick={() => go.current(index-1)}><ArrowLeft size={21}/></button>
          <span className="font-mono">0{index+1} / 0{count}</span>
          <button aria-label={stories.next} onClick={() => go.current(index+1)}><ArrowRight size={21}/></button>
        </div>
      </div>
      <div ref={frame} data-cursor="Drag" className="story-frame" tabIndex={0} role="group" aria-label={stories.label} aria-live="polite">
        <div className="story-track" ref={track} style={{width: (100 * count) + '%'}}>
          {TESTIMONIALS.map((story, i) => (
            <figure style={{flexBasis: (100 / count) + '%'}} key={story.id} aria-hidden={i !== index}>
              <Quote aria-hidden size={34}/>
              <blockquote>“{story.quote}”</blockquote>
              <figcaption>
                <span aria-hidden className="font-mono">{story.initials}</span>
                <div><strong>{story.name}</strong><p>{story.role}</p></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Engagement() {
  return (
    <section id="engagement" className="home-block home-tint">
      <div className="wrap">
        <Heading {...HOME.engagement}/>
        <div className="engagement-models">
          {ENGAGEMENT_MODELS.map(item => (
            <article key={item.id} data-batch className={`panel ${item.popular ? 'recommended' : ''}`}>
              {item.popular && <i data-glow aria-hidden/>}
              <h3 className="home-subtitle">{item.name}</h3>
              {item.popular && <span className="font-mono">{HOME.engagement.popular}</span>}
              <p>{item.subtitle}</p>
              <strong>{item.headlinePrice}</strong>
              <p>{item.subPrice}</p>
              <Checks items={item.bullets}/>
              <Link href="/contact" className={item.popular ? 'btn-primary' : 'btn-secondary'}>
                {item.ctaLabel}<ArrowRight/>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Insights() {
  const data = HOME.insights;
  const rail = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const paused = useMotionPaused();
  function move(next: number) {
    const list = rail.current;
    const card = list?.children[next] as HTMLElement | undefined;
    if (list && card) list.scrollTo({left:card.offsetLeft, behavior: paused ? 'instant' : 'smooth'});
  }
  const featured = INSIGHTS.find(item => item.featured) ?? INSIGHTS[0];
  const articles = INSIGHTS.filter(item => item.slug !== featured.slug).slice(0, 3);
  return (
    <section id="insights" className="home-block wrap home-insights">
      <div className="home-insights-intro">
        <Heading {...data}/>
        <Link href="/insights" className="btn-secondary">{data.action}<ArrowRight/></Link>
      </div>
      <div className="story-nav insight-nav">
        <button type="button" aria-label={data.previous} disabled={page===0} onClick={()=>move(page-1)}><ArrowLeft size={20}/></button>
        <span aria-live="polite" className="font-mono">{page+1} / {articles.length+1}</span>
        <button type="button" aria-label={data.next} disabled={page===articles.length} onClick={()=>move(page+1)}><ArrowRight size={20}/></button>
      </div>
      <div ref={rail} className="insights-list" data-lenis-prevent-touch
        onScroll={e=>{
          const el=e.currentTarget;
          const stride=(el.children[1] as HTMLElement)?.offsetLeft;
          if(stride) setPage(Math.min(articles.length,Math.max(0,Math.round(el.scrollLeft/stride))));
        }}
        onKeyDown={e=>{
          if(e.currentTarget.scrollWidth<=e.currentTarget.clientWidth) return;
          if(e.key!=='ArrowLeft' && e.key!=='ArrowRight') return;
          e.preventDefault();
          const next=page+(e.key==='ArrowLeft'?-1:1);
          (e.currentTarget.children[next] as HTMLElement | undefined)?.focus({preventScroll:true});
          move(next);
        }}>
        {[featured, ...articles].map((article,i) => (
          <Link href={`/insights/${article.slug}`} key={article.slug}>
            <div className="home-image">
              {article.image ? <StudioImage src={article.image} alt={article.title} loading="lazy"/> :
                <div className="article-motif" aria-hidden>
                  {article.category==='Web' ? <Globe2/> : article.category==='HRM' ? <Users/> : <Database/>}
                </div>}
            </div>
            <div className="font-mono">{!i && data.featured + ' · '}{article.category} · {article.publishedAt} · {article.readTime}</div>
            <h3 className="home-subtitle">{article.title}</h3>
            <p>{article.excerpt}</p>
            <span className="inline-action">{!i ? data.article : data.more} <ArrowRight size={17}/></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
