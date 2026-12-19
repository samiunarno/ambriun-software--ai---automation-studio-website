'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { SERVICES } from '@/content/services';
import { MOTION_CONFIG as M, SCENE_MOTION as stream } from '@/motion/config';
import { useMotionPaused } from '@/motion/preferences';
import { useOnscreen } from './Stage';
import './constellation.css';

// Positions are in percentage points. Z controls apparent radius and parallax.
const points = [[50,52,1], [15,39,.84], [53,14,.79], [79,80,.83],
  [46,85,.89], [86,33,.83], [18,78,.93]];
const pairs = [[1,6],[1,0],[6,0],[1,2],[2,0],[2,5],[0,5],[0,4],[4,5],[3,5],[3,0],[3,4],[4,6]];

export function Constellation({selected=[]}:{selected?:readonly string[]}) {
  const ref = useRef<HTMLDivElement>(null);
  const paused = useMotionPaused();
  const visible = useOnscreen(ref);
  const [hover, setHover] = useState<number>();
  const [focus, setFocus] = useState<number>();
  const active = hover ?? focus;
  const lit = (index:number) => active === index || selected.includes(SERVICES[index].slug);
  useEffect(() => {
    if (active === undefined) return;
    const card = document.querySelector(`[data-accent="${active}"]`)?.closest('a');
    if (!card) return;
    card.setAttribute('data-highlighted','true');
    return () => card.removeAttribute('data-highlighted');
  }, [active]);
  const point = active === undefined || paused ? [50, 50] : points[active];
  const angle = M.distance.tiltMaxDeg / 65;
  return (
    <motion.div className="orbital-map" ref={ref}
      style={{transformPerspective:900, transformStyle:'preserve-3d'}}
      animate={{rotateY:(point[0]-50)*angle, rotateX:(50-point[1])*angle}}
      transition={paused ? {duration:0} : M.spring.gentle}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {pairs.map(([a,b])=>(
          <motion.line key={a+'-'+b} x1={points[a][0]} y1={points[a][1]}
            x2={points[b][0]} y2={points[b][1]} vectorEffect="non-scaling-stroke"
            animate={{ opacity:lit(a)||lit(b) ? .96 : .34 }} transition={{duration:paused ? 0 : M.duration.micro}} />
        ))}
      </svg>
      {SERVICES.map((service,i) => {
        const [x,y,z] = points[i];
        return (
          <Link key={service.slug} className="orbital-node" href={'/services/'+service.slug}
            style={{left:x+'%',top:y+'%',transform:'translateZ('+z*M.distance.parallaxSlow+'px)'}} data-selected={lit(i)}
            onFocus={()=>setFocus(i)} onBlur={()=>setFocus(undefined)}
            onPointerEnter={()=>setHover(i)} onPointerLeave={()=>setHover(undefined)}>
            <motion.span aria-hidden className="orbital-bead"
              animate={{scale:lit(i) ? 1+stream.cameraOrbit : z}}
              transition={paused ? {duration:0} : M.spring.snappy}>
              {visible && !paused && <motion.span className="orbital-pulse"
                animate={{opacity:[.55,0], scale:[1,2]}}
                transition={{duration:M.duration.section*3, delay:i*M.stagger.relaxed, repeat:Infinity}}/>}
            </motion.span>
            <span>{service.title}</span>
          </Link>
        );
      })}
    </motion.div>
  );
}
