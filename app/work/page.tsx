import type { Metadata } from 'next';
import { WorkClient } from '@/components/WorkClient';

export const metadata: Metadata = {
  title: 'Our Work & Case Studies — Backbenchers Lab',
  description:
    'Explore custom storefronts, WordPress e-commerce stores and multi-module ERP systems built by Backbenchers Lab.',
};

export default function WorkPage() {
  return <WorkClient />;
}
