import { staticMeta } from '@/lib/meta';
import { InnerLegal } from '@/components/Inner';
import { terms } from '@/content/terms';

export const metadata = staticMeta('/terms');

export default function TermsPage() {
  return <InnerLegal copy={terms} />;
}
