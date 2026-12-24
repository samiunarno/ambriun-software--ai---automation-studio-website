'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef, useState } from 'react';
import type { CaseStudy } from '@/content/proof';
import { work } from '@/content/work';
import { dragPlugin, gsap, useGSAP } from '@/motion/gsap';
import { timing as t } from '@/motion/config';

export function CaseGallery({cases}: {cases: CaseStudy[]}) {
  const slides = cases.flatMap(item => item.screenshots?.map(screen => ({...screen, client: item.client, result: item.result})) ?? [{src: '', alt: '', client: item.client, result: item.result}]);
  const [index, select] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const move = useRef<(n: number) => void>(() => {});
  useGSAP(() => {
    const line = track.current!;
    const viewport = stage.current!;
    let current = 0;
    let closed = false;
    let release: (() => void) | undefined;
    const media = matchMedia(t.allowed);
    const enabled = () => media.matches && document.documentElement.dataset.motion !== 'paused';
    const place = (n: number, animated = true) => {
      current = (n + slides.length) % slides.length;
      select(current);
      gsap.to(line, {x: -current * viewport.clientWidth, duration: animated && enabled() ? t.ui : 0, ease: t.ease, overwrite: true});
    };
    move.current = place;
    const reset = () => place(current, false);
    const resize = new ResizeObserver(reset);
    resize.observe(viewport);
    const mode = new MutationObserver(reset);
    mode.observe(document.documentElement, {attributeFilter: ['data-motion']});
    media.addEventListener('change', reset);
    if (slides.length > 1) dragPlugin().then(Draggable => {
      if (closed) return;
      const [drag] = Draggable.create(line, {
        type: 'x', minimumMovement: 6, allowNativeTouchScrolling: true,
        onDragEnd() {
          const delta = this.endX + current * viewport.clientWidth;
          place(current - (Math.abs(delta) > 36 ? Math.sign(delta) : 0));
        },
      });
      release = () => drag.kill();
    });
    return () => {
      closed = true;
      gsap.killTweensOf(line);
      release?.();
      resize.disconnect();
      mode.disconnect();
      media.removeEventListener('change', reset);
    };
  }, {scope: stage});
  return (
    <div data-gallery ref={stage} className="min-w-0 overflow-hidden">
      <div className="flex" ref={track}>
        {slides.map(({src,alt,client,result},i) =>
          <div key={i} className="w-full shrink-0" aria-hidden={index !== i}>
            {src && <Image alt={alt} src={src} width={900} height={600} className="mb-5 rounded-xl" draggable={false} />}
            <h3>{client}</h3><p>{result}</p>
          </div>)}
      </div>
      {slides.length > 1 && <div className="flex gap-4">
        <button className="size-12" type="button" aria-label={work.previous} onClick={() => move.current(index - 1)}><ArrowLeft /></button>
        <button className="size-12" type="button" aria-label={work.next} onClick={() => move.current(index + 1)}><ArrowRight /></button>
      </div>}
    </div>
  );
}
