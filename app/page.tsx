import { staticMeta } from '@/lib/meta';
import { StudioHero } from '@/components/StudioHero';
import { StudioSections } from '@/components/StudioSections';

export const metadata = staticMeta('/');

export default function StudioHome() {
  return (
    <>
      <StudioHero />
      <StudioSections />
    </>
  );
}
