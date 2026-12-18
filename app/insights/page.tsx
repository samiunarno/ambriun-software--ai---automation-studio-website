import type { Metadata } from 'next';
import { InsightsClient } from '@/components/InsightsClient';

export const metadata: Metadata = {
  title: 'Insights & Guides — Backbenchers Lab',
  description:
    'Practical articles on SaaS tech stacks (Go vs PHP), custom vs ready-made software, HRM automation, and digital growth.',
};

export default function InsightsPage() {
  return <InsightsClient />;
}
