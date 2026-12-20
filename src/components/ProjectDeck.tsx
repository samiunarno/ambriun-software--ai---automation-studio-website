'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '@/content/work';
import { projectUI, work } from '@/content/pages';
import { MOTION_CONFIG as M, projectMotion as P } from '@/motion/config';
import { useMotionPaused } from '@/motion/preferences';
import { StudioImage } from './StudioImage';
import { StudioDrawing } from './StudioDrawing';

const count = CASE_STUDIES.length;

export function ProjectDeck() {
  const [index, setIndex] = useState(0);
  const paused = useMotionPaused();
  const start = useRef<{x:number; y:number} | null>(null);
  const swiped = useRef(false);
  const move = (delta: number) => setIndex(i => (i + delta + count) % count);
  const active = CASE_STUDIES[index];

  return <div className="project-deck" role="group" aria-label={projectUI.gallery}
    onKeyDown={event => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }}>
    <StudioDrawing kind="work"/>
    <Link className="deck-stack" href={'/work/' + active.slug}
      onPointerDown={()=>{swiped.current=false;}}
      onTouchStart={event=>{
        const point = event.touches[0];
        start.current = event.touches.length === 1 ? {x:point.clientX,y:point.clientY} : null;
      }}
      onTouchCancel={()=>{start.current=null;}}
      onTouchEnd={event=>{
        if(!start.current) return;
        const dx = event.changedTouches[0].clientX - start.current.x;
        const dy = event.changedTouches[0].clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx)>P.swipe && Math.abs(dx)>Math.abs(dy)) {
          swiped.current=true;
          move(dx<0?1:-1);
        }
      }}
      onClick={event=>{ if(swiped.current && event.detail) event.preventDefault(); }}>
      <span className="sr-only">{work.readFull} · </span>
      {CASE_STUDIES.map((study,i)=>{
        const depth=(i-index+count)%count;
        return <motion.span key={study.slug} className="deck-card" aria-hidden={depth!==0}
          initial={false} style={{zIndex:count-depth}}
          animate={{rotate:depth*P.cardStep, y:(-depth*P.cardOffset)+'%', scale:1-depth*P.cardScale}}
          transition={paused?{duration:0}:M.spring.gentle}>
          <StudioImage src={study.image} alt={study.imageAlt} fetchPriority={i===0?'high':'low'} draggable={false}/>
          <span className="deck-legend">
            <span><small>{study.category} · {study.timeline}</small>{study.client}</span>
            <ArrowUpRight aria-hidden/>
          </span>
        </motion.span>;
      })}
    </Link>
    <div className="deck-controls">
      <button aria-label={work.previous} onClick={()=>move(-1)}><ArrowLeft size={18}/></button>
      <div className="deck-pages">
        {CASE_STUDIES.map((study,i)=><button key={study.slug}
          aria-label={projectUI.goTo+' · '+study.client}
          aria-pressed={i===index} onClick={()=>setIndex(i)}><span/></button>)}
      </div>
      <button aria-label={work.next} onClick={()=>move(1)}><ArrowRight size={18}/></button>
      <span className="sr-only" aria-live="polite" aria-atomic="true">{active.client}, {index+1} / {count}</span>
    </div>
  </div>;
}
