'use client';

import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { OrthographicCamera } from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei/core/PerformanceMonitor';
import { damp } from 'maath/easing';
import { createField } from './objects/particles';
import { levels, type Level } from './quality';
import { motion, pose, type Driver } from './sceneStates';

const Finish = lazy(() => import('./Finish'));

type SceneProps = {
  proxy: Driver;
  level: Level;
  active: boolean;
  compact?: boolean;
};

function ParticleCloud({ proxy, level, active, compact }: SceneProps) {
  const invalidate = useThree(s => s.invalidate);
  const gl = useThree(s => s.gl);
  const state = useRef({ t:0, x:motion.idlePointer, y:motion.idlePointer, position:0 });
  const count = levels[level].particles;
  const field = useMemo(() => createField(count), [count]);
  useEffect(() => () => field.dispose(), [field]);
  useEffect(() => {
    if (!active) return;
    proxy.wake = () => { if (!document.hidden) invalidate(); };
    invalidate();
    return () => { delete proxy.wake; };
  }, [active, invalidate, proxy]);
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.setAttribute('aria-hidden','true');
    const host = canvas.closest<HTMLElement>('.particle-live');
    const ready = () => {
      if (host && !gl.getContext().isContextLost()) host.dataset.ready = '';
    };
    let raf = requestAnimationFrame(ready);
    const lost = () => {
      cancelAnimationFrame(raf);
      if (host) delete host.dataset.ready;
    };
    const restored = () => {
      invalidate();
      raf = requestAnimationFrame(ready);
    };
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored',restored);
    return () => {
      lost();
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
    };
  }, [gl, invalidate]);

  useFrame(({camera}, delta) => {
    if (!(camera instanceof OrthographicCamera)) return;
    const s = state.current;
    const dt = Math.min(delta, motion.drift);
    let moving = false;
    if (active) {
      const x = damp(s, 'x', proxy.x, motion.recoil, dt);
      const y = damp(s, 'y', proxy.y, motion.recoil, dt);
      const travel = damp(s, 'position', proxy.progress, motion.phaseStep, dt);
      moving = x || y || travel;
      // A reversible phase gives exactly the same sphere on the way back.
      s.t = compact ? s.t + dt * motion.phaseSpeed * motion.ambientGain : s.position * motion.travel;
    }
    const current = pose(s.position);
    camera.position.set(Math.sin(current*Math.PI)*motion.cameraOrbit, current*motion.cameraDolly, 4);
    camera.lookAt(0,0,0);
    camera.left = camera.bottom = -1;
    camera.right = camera.top = 1;
    camera.updateProjectionMatrix();
    const gain = Math.sqrt(100000/count)*(compact ? motion.ambientGain : 1);
    field.update(s.t,current,s.x,s.y,gl.domElement.width,gain);
    if ((compact || moving) && active && !document.hidden && !gl.getContext().isContextLost()) invalidate();
  });
  return <primitive object={field.object} />;
}

export default function Scene({level, active, proxy, compact}:SceneProps) {
  const [quality, setQuality] = useState<Level>(compact ? 'low' : level);
  const settings = levels[quality];
  const [poor, setPoor] = useState(false);
  if (poor) return null;
  return (
    <div className="particle-live" data-quality={quality}>
      <Canvas resize={{offsetSize:true}} orthographic flat frameloop="demand" dpr={[1, settings.dpr]}
        gl={{alpha:false, antialias:false, powerPreference:'default'}}
        style={{pointerEvents:'none'}}>
        <ParticleCloud level={quality} active={active} proxy={proxy} compact={compact} />
        {active && compact && <PerformanceMonitor key={quality} bounds={() => [40, 60]}
          onDecline={() => quality==='high' ? setQuality('medium') : setPoor(true)} />}
        {settings.post && <Suspense fallback={null}><Finish /></Suspense>}
      </Canvas>
    </div>
  );
}
