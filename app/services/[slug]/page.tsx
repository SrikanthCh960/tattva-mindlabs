import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {CategoryPage, ServicePage} from '@/components/directory-detail';
import {directoryServices, serviceCategories} from '@/lib/service-directory';

type Props = {params: Promise<{slug: string}>};

function offeringForSlug(slug: string) {
  const currentSlug = slug === 'inner-child-womb-regression' ? 'inner-child-healing' : slug;
  return directoryServices.find(item => item.slug === currentSlug);
}

export function generateStaticParams() {
  return [...serviceCategories, ...directoryServices, {slug: 'inner-child-womb-regression'}]
    .map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  const offering = serviceCategories.find(category => category.slug === slug) ?? offeringForSlug(slug);
  return {title: offering?.name, description: offering?.intro};
}

export default async function ServiceRoute({params}: Props) {
  const {slug} = await params;
  const category = serviceCategories.find(item => item.slug === slug);
  if (category) return <CategoryPage category={category}/>;
  const service = offeringForSlug(slug);
  if (!service) notFound();
  return <ServicePage service={service}/>;
}
