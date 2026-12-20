'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Expand, X, ZoomIn, ZoomOut } from 'lucide-react';
import { projectUI as labels } from '@/content/pages';
import type { CaseStudy } from '@/content/work';
import { useMotionPaused } from '@/motion/preferences';
import { MOTION_CONFIG as M, projectMotion } from '@/motion/config';
import { ProjectCover } from './WorkGrid';
import { StudioImage } from './StudioImage';

type ImageProps = Pick<CaseStudy, 'slug' | 'client' | 'image' | 'imageAlt'>;

export function ProjectImage({study}: {study:ImageProps}) {
  const paused=useMotionPaused();
  const modal=useRef<HTMLDialogElement>(null);
  const pane=useRef<HTMLDivElement>(null);
  const [open,setOpen]=useState(false);
  const [zoom,setZoom]=useState(false);
  useEffect(()=>{
    const el=modal.current;
    if(!open || !el) return;
    const root=document.documentElement;
    const previous=root.style.overflow;
    el.showModal();
    root.style.overflow='hidden';
    return ()=>{el.close();root.style.overflow=previous;};
  },[open]);
  useEffect(()=>{
    const el=pane.current;
    if(!el || !zoom) return;
    el.scrollLeft=(el.scrollWidth-el.clientWidth)/2;
    el.scrollTop=(el.scrollHeight-el.clientHeight)/2;
  },[zoom]);

  return <div className="project-image">
    <ProjectCover study={study} detail/>
    <button className="expand-image" onClick={()=>{setZoom(false);setOpen(true);}}
      aria-haspopup="dialog" aria-label={labels.enlarge}>
      <span><Expand size={18}/>{labels.enlarge}</span>
    </button>
    <dialog ref={modal} className="image-viewer" aria-label={study.client} data-lenis-prevent
      onCancel={e=>{e.preventDefault();setOpen(false);}}
      onClick={e=>{if(e.target===modal.current)setOpen(false);}}>
      {open && <motion.div initial={paused ? false:{opacity:0,scale:projectMotion.revealScale}}
        animate={{opacity:1,scale:1}} transition={{duration:M.duration.micro,ease:M.ease.framer}}>
        <div className="viewer-bar">
          <strong>{study.client}</strong>
          <button aria-label={zoom?labels.zoomOut:labels.zoomIn} onClick={()=>setZoom(!zoom)}>
            {zoom?<ZoomOut size={20}/>:<ZoomIn size={20}/>}
          </button>
          <button aria-label={labels.close} onClick={()=>setOpen(false)}><X size={22}/></button>
        </div>
        <div className="viewer-pane" ref={pane} data-zoom={zoom} tabIndex={zoom?0:undefined}>
          <StudioImage src={study.image} alt={study.imageAlt} draggable={false}/>
        </div>
      </motion.div>}
    </dialog>
  </div>;
}
