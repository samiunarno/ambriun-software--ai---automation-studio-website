import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Texture, Vector2 } from 'three';
import { damp } from 'maath/easing';
import { MOTION_CONFIG as M, SCENE_MOTION as scene } from '@/motion/config';
import vertexShader from './shaders/cover.vert.glsl';
import fragmentShader from './shaders/cover.frag.glsl';

interface RippleProps { src:string; position:{ x:number; y:number } }

function Distortion({ src, position }:RippleProps) {
  const ready = useRef(false);
  const uniforms = useMemo(() => ({
    photo:{value:new Texture()}, locationUV: {value:new Vector2(position.x,position.y)},
    fit:{value:new Vector2()}, reveal:{value:0}, phase:{value:0},
  }), [position]);
  useEffect(() => {
    const texture = uniforms.photo.value;
    const img = new Image();
    img.onload = () => {
      texture.image = img;
      texture.needsUpdate = true;
      ready.current = true;
    };
    img.src = src;
    return () => {
      img.onload = null;
      texture.dispose();
      ready.current = false;
    };
  }, [src, uniforms]);
  useFrame(({size,invalidate},delta) => {
    if (!document.hidden) invalidate();
    if (!ready.current) return;
    const img = uniforms.photo.value.image as HTMLImageElement;
    const aspect = size.width * img.height / (size.height * img.width);
    uniforms.fit.value.set(Math.min(1,aspect),Math.min(1,1/aspect));
    const dt = Math.min(delta,scene.drift);
    damp(uniforms.locationUV.value,'x',position.x,scene.recoil,dt);
    damp(uniforms.locationUV.value,'y',position.y,scene.recoil,dt);
    uniforms.phase.value += dt * scene.phaseSpeed;
    uniforms.reveal.value = Math.min(1, uniforms.reveal.value + dt/M.duration.reveal);
  });
  return (
    <mesh frustumCulled={false}>
      <planeGeometry/>
      <shaderMaterial transparent vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
    </mesh>
  );
}

export default function Ripple(props:RippleProps) {
  return (
    <Canvas frameloop="demand" gl={{alpha:true, antialias:false}} dpr={[1,1.5]}
      flat style={{pointerEvents:'none'}}>
      <Distortion {...props} />
    </Canvas>
  );
}
