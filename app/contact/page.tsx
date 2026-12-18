import type { Metadata } from 'next';
import { ContactClient } from '@/components/ContactClient';

export const metadata: Metadata = {
  title: 'Contact Us — Backbenchers Lab',
  description:
    'Book a free 30-minute consultation with Backbenchers Lab. Reply within 1 business hour and itemised written quote within 48 hours.',
};

interface ContactPageProps {
  searchParams: Promise<{ need?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { need } = await searchParams;
  return <ContactClient initialNeed={need} />;
}
