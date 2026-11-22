import {categoryById, categoryHref, directoryServices, serviceHref} from './service-directory';

export type FeaturedOffering = {
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
};

export const featuredServices: FeaturedOffering[] = (['psychology', 'energy', 'exploration'] as const).map(id => {
  const category = categoryById(id);
  return {
    title: category.name,
    description: category.intro,
    href: categoryHref(id),
    image: category.image,
    alt: category.imageAlt,
  };
});

export const featuredPractices: FeaturedOffering[] = ([
  ['ice-bath-experiences', 'Ice Baths'],
  ['reiki-healing', 'Reiki Healing'],
  ['past-life-regression', 'Past Life Regression'],
] as const).map(([slug, title]) => {
  const practice = directoryServices.find(service => service.slug === slug)!;
  return {
    title,
    description: practice.intro,
    href: serviceHref(slug),
    image: practice.image,
    alt: practice.imageAlt,
  };
});
