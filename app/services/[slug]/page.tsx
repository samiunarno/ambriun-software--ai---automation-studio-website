import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceDetailClient } from '@/components/ServiceDetailClient';
import { SERVICES, findServiceBySlug } from '@/content/services';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = findServiceBySlug(slug);
  if (!service) {
    return { title: 'Service Not Found — Backbenchers Lab' };
  }
  return {
    title: `${service.title} — Backbenchers Lab`,
    description: service.heroSubheading,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = findServiceBySlug(slug);
  if (!service) {
    notFound();
  }
  return <ServiceDetailClient service={service} />;
}
