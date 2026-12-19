import type { Metadata } from 'next';
import { WorkClient } from '@/components/WorkClient';

export const metadata: Metadata = {
  title: 'Our Work & Case Studies — Ambriun',
  description:
    'Explore custom storefronts, WordPress e-commerce stores and multi-module ERP systems built by Ambriun.',
};

export default function WorkPage() {
  return <WorkClient />;
}
