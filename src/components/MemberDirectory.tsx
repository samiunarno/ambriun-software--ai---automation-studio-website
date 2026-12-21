'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, LayoutGrid, List, X } from 'lucide-react';
import { motion } from 'motion/react';
import { TEAM_MEMBERS } from '@/content/site';
import { aboutControls as labels } from '@/content/pages';
import { MOTION_CONFIG as M } from '@/motion/config';
import { useMotionPaused } from '@/motion/preferences';

const count = TEAM_MEMBERS.length;
const colors = ['#6236ed','#5140bf','#464286','#5730ad','#4d21ae','#6532b0','#49417c','#5b37aa'];
const number = (n:number) => String(n+1).padStart(2,'0');

// A distinct family of orbital drawings for the supplied initials.
function Emblem({index}:{index:number}) {
  return <span aria-hidden className="member-art" style={{'--pigment':colors[index%colors.length]} as CSSProperties}>
    <svg viewBox="-150 -90 300 180" preserveAspectRatio="xMidYMid slice" fill="none">
      {Array.from({length:26},(_,i)=>(
        <ellipse key={i} rx={98+i*1.9} ry={42+index*3+i*.75}
          transform={'rotate('+(index*27+i*(1.6+index*.28)-48)+')'}
          stroke="currentColor" opacity={.19+i*.014} strokeWidth=".7"/>
      ))}
    </svg>
    <span>{TEAM_MEMBERS[index].initials}</span>
  </span>;
}

function CopyName({index}:{index:number}) {
  const [message,setMessage] = useState<string>(labels.copy);
  const member = TEAM_MEMBERS[index];
  async function copy() {
    try {
      await navigator.clipboard.writeText(member.name + ' — ' + member.role);
      setMessage(labels.copied);
    } catch { setMessage(labels.failed); }
  }
  return <button className="member-copy" onClick={copy} aria-live="polite">
    {message===labels.copied?<Check size={16}/>:<Copy size={16}/>}{message}
  </button>;
}

export function MemberDirectory() {
  const paused=useMotionPaused();
  const [list,setList]=useState(false);
  const [current,setCurrent]=useState<number|null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const open=current!==null;
  const index=current??0;
  const member=TEAM_MEMBERS[index];
  const touch=useRef<number|null>(null);
  const step=(delta:number)=>setCurrent(n=>n===null?null:(n+delta+count)%count);
  useEffect(()=>{
    const el=dialog.current;
    if(!el || !open) return;
    el.showModal();
    const root=document.documentElement;
    const overflow=root.style.overflow;
    root.style.overflow='hidden';
    return ()=>{el.close();root.style.overflow=overflow;};
  },[open]);
  return <section className="band member-section" id="team" aria-labelledby="members-title">
    <div className="wrap">
      <div className="member-heading">
        <div><p className="eyebrow">{labels.people}</p>
          <h2 className="title mt-4" id="members-title">The people behind the work</h2>
        </div>
        <div className="member-switch">
          {[LayoutGrid,List].map((Icon,i)=><button key={i} aria-label={i?labels.list:labels.grid}
            aria-pressed={list===!!i} onClick={()=>setList(!!i)}><Icon size={19}/></button>)}
        </div>
      </div>
      <div className="members" data-list={list}>
        {TEAM_MEMBERS.map((item,i)=>
          <motion.article key={item.name} layout={paused?false:'position'} transition={M.spring.gentle}
            whileHover={paused?undefined:{y:-M.distance.magneticPx/2}}>
            <Emblem index={i}/>
            <div className="member-info"><h3>{item.name}</h3><p>{item.role}</p></div>
            <button aria-haspopup="dialog" aria-label={labels.view+' · '+item.name}
              onClick={()=>setCurrent(i)}><ArrowUpRight size={19}/></button>
          </motion.article>)}
      </div>
    </div>
    <dialog className="member-dialog" aria-labelledby="member-name" ref={dialog} data-lenis-prevent
      onCancel={e=>{e.preventDefault();setCurrent(null);}}
      onClick={e=>{if(e.target===dialog.current)setCurrent(null);}}
      onKeyDown={e=>{
        if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);}
      }}>
      {open && <div className="profile-sheet">
        <button className="member-close" aria-label={labels.close} onClick={()=>setCurrent(null)}><X size={20}/></button>
        <motion.div key={index} initial={paused?false:{opacity:0,y:M.distance.magneticPx}}
          animate={{opacity:1,y:0}} transition={{duration:M.duration.micro,ease:M.ease.framer}}
          onTouchStart={e=>{touch.current=e.touches[0].clientX;}}
          onTouchEnd={e=>{
            const dx=e.changedTouches[0].clientX-(touch.current??e.changedTouches[0].clientX);
            if(Math.abs(dx)>M.distance.parallaxFast)step(dx<0?1:-1);
            touch.current=null;
          }}>
          <Emblem index={index}/>
          <div className="profile-info" aria-live="polite" aria-atomic="true">
            <h3 id="member-name">{member.name}</h3>
            <p>{member.role}</p>
            <CopyName index={index}/>
          </div>
        </motion.div>
        <div className="member-controls">
          <button aria-label={labels.previous} onClick={()=>step(-1)}><ArrowLeft size={20}/></button>
          <span className="font-mono">{number(index)} / {number(count-1)}</span>
          <button aria-label={labels.next} onClick={()=>step(1)}><ArrowRight size={20}/></button>
        </div>
      </div>}
    </dialog>
  </section>;
}
