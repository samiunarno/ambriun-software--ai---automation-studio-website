import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Points, ShaderMaterial, Vector2,
} from 'three';
import { SCENE_MOTION as motion } from '@/motion/config';
import vertexShader from '../shaders/field.vert.glsl';
import fragmentShader from '../shaders/field.frag.glsl';

/** One point list, no per-frame vertex uploads. The vertex ID seeds all poses. */
export function createField(count:number) {
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Uint8Array(count*3), 3));
  const uniforms = {
    samples:{value:Math.round(Math.sqrt(count)*2.25)}, pointCount:{value:count},
    phase: {value:0}, stepIndex:{value:0}, pointer:{value:new Vector2(3,3)},
    size:{value:1}, gain:{value:1}, force:{value:motion.repel},
  };
  const material = new ShaderMaterial({
    uniforms, vertexShader, fragmentShader,
    depthTest:false, depthWrite:false, transparent:true, toneMapped:false,
    blending:AdditiveBlending,
  });
  const object = new Points(geometry, material);
  object.frustumCulled = false;
  function update(seconds:number, progress:number, x:number, y:number, pixels:number, brightness:number) {
    uniforms.phase.value = seconds;
    uniforms.stepIndex.value = progress;
    uniforms.pointer.value.set(x,y);
    uniforms.size.value = Math.max(.35,pixels/720);
    uniforms.gain.value = brightness;
  }
  function dispose() {
    material.dispose();
    geometry.dispose();
  }
  return { object, update, dispose };
}
