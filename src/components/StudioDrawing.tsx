'use client';

import { useId, useRef } from 'react';
import { gsap, useGSAP } from '@/motion/gsapSetup';
import { media, MOTION_CONFIG as M } from '@/motion/config';
import { useMotionPaused } from '@/motion/preferences';

type Study = 'services' | 'work' | 'insights' | 'contact';

// Each stack is built in local SVG coordinates. Keep its outline as a real
// vector at every zoom level and animate the groups, not the individual wires.
function Slices({kind, ink}: {kind:Study; ink:string}) {
  return <>
    {Array.from({length:4},(_,layer)=>
      <g key={layer} data-slice="">
        {Array.from({length:12},(_,j)=>{
          const n=layer*12+j;
          const t=n/47;
          const angle=360*t;
          const strokeWidth=j===11?1.85:1;
          const strokeOpacity=.48+t*.45;
          const pen={stroke:ink,strokeWidth,strokeOpacity};
          switch(kind) {
            case 'services':
              return <rect key={n} {...pen} x="-99" y="-99" width="198" height="198" rx="16"
                fill="var(--sheet)" fillOpacity=".16"
                transform={`translate(0 ${104-layer*56-j*3.55}) scale(1.21 .54) rotate(${36+t*18})`}/>;
            case 'work':
              return <rect key={n} {...pen} x="-100" y="-100" width="200" height="200" rx="29"
                transform={`translate(${(t-.5)*140} ${(.5-t)*54}) rotate(${t*105-52}) scale(.85 1)`}/>;
            case 'insights':
              return <path key={n} {...pen} transform={`rotate(${(t-.5)*102} 0 124)`}
                d="M-42 104 Q-65 94 -65 58 L-65 -102 Q-65 -115 -51 -115 H54 Q65 -115 65 -101 V70 Q65 92 43 105 Q0 121 -42 104Z"/>;
            case 'contact':
              return <ellipse key={n} {...pen} rx={76+24*Math.cos(t*Math.PI*2)} ry={33+32*t}
                transform={`translate(${112*Math.cos(t*Math.PI*2)} ${58*Math.sin(t*Math.PI*4)}) rotate(${angle})`}/>;
          }
        })}
      </g>
    )}
  </>;
}

export function StudioDrawing({kind}:{kind:Study}) {
  const id=useId().replace(/:/g,'');
  const root=useRef<SVGSVGElement>(null);
  const paused=useMotionPaused();
  useGSAP(()=>{
    const svg=root.current;
    if (!svg || paused) return;
    const mm=gsap.matchMedia();
    mm.add(media.motion,()=>{
      const layers=svg.querySelectorAll('[data-slice]');
      gsap.from(layers,{y:M.distance.revealY,opacity:.18,duration:M.duration.section,
        stagger:M.stagger.normal,ease:M.ease.gsap,clearProps:'transform,opacity'});
      gsap.to(svg.querySelector('[data-drift]'),{
        y:-M.distance.parallaxSlow,rotation:M.distance.tiltMaxDeg,svgOrigin:'0 0',ease:'none',
        scrollTrigger:{trigger:svg,start:'top 30%',end:'bottom top',scrub:true},
      });
    });
    return ()=>mm.revert();
  },{scope:root,dependencies:[paused,kind],revertOnUpdate:true});

  return <svg ref={root} aria-hidden className="studio-drawing" viewBox="-240 -178 480 356" fill="none">
    <defs>
      <linearGradient id={id} x1="0" x2="1" y1="0" y2=".82">
        <stop stopColor="var(--wire-edge)"/><stop offset=".35" stopColor="var(--wire)"/>
        <stop offset=".66" stopColor="var(--wire-ice)"/><stop offset="1" stopColor="var(--wire-edge)"/>
      </linearGradient>
    </defs>
    <g stroke="currentColor" opacity=".42">
      {[-212,212].flatMap(x=>[-133,133].map(y=>
        <path key={x+'-'+y} d={`M${x-5} ${y}h10m-5 -5v10`}/>))}
      <path d="M-229 0H229M0 -154V154" strokeDasharray="2 7" opacity=".5"/>
    </g>
    <g data-drift=""><Slices kind={kind} ink={'url(#'+id+')'}/></g>
  </svg>;
}
