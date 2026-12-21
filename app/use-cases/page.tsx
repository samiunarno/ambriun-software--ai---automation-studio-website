import { staticMeta } from '@/lib/meta';
import { InnerIntro } from '@/components/Inner';
import { UseCases } from '@/components/UseCases';
import { useCases } from '@/content/use-cases';

export const metadata = staticMeta('/use-cases');

export default function UseCasesPage() {
  return (
    <div className="wrap section">
      <InnerIntro eyebrow={useCases.eyebrow} title={useCases.title} />
      <UseCases />
    </div>
  );
}
