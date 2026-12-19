import Link from 'next/link';
import { ParticleAccent } from '@/three/ParticleAccent';
import { ui } from '@/content/interface';

export default function NotFound() {
  return (
    <section className="wrap grid place-items-center text-center py-12">
      <div className="w-48"><ParticleAccent /></div>
      <p className="font-mono text-lg text-[var(--text-dim)]">404</p>
      <h1 className="text-4xl md:text-6xl my-8 font-medium tracking-tight">{ui.notFound}</h1>
      <Link className="btn-primary" href="/">{ui.home}</Link>
    </section>
  );
}
