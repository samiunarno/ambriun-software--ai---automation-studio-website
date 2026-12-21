import { staticMeta } from '@/lib/meta';
import { InnerLegal } from '@/components/Inner';
import { privacy } from '@/content/privacy';

export const metadata = staticMeta('/privacy');

export default function PrivacyPage() {
  return <InnerLegal copy={privacy} />;
}
