import { Bloom, ChromaticAberration, EffectComposer, Vignette } from '@react-three/postprocessing';

export default function Finish() {
  return (
    <EffectComposer multisampling={2} enableNormalPass={false}>
      <Bloom mipmapBlur intensity={0.18} luminanceThreshold={0.82} radius={0.32} />
      <ChromaticAberration offset={[0.00045, 0.00018]} radialModulation modulationOffset={0.24} />
      <Vignette offset={0.16} darkness={0.09} />
    </EffectComposer>
  );
}
