'use client';

import {useEffect, useState} from 'react';
import Link from 'next/link';
import {DirectoryPhoto} from './directory-photo';
import {categoryHref, serviceCategories, serviceHref, servicesInCategory, type CategoryId} from '@/lib/service-directory';

const labels = {
  psychology: 'Counselling & conversation',
  energy: 'Intention & ritual',
  exploration: 'Reflection & personal growth',
  body: 'Movement, breath & everyday habits',
};

export function DirectoryCatalog() {
  const [selected, setSelected] = useState<CategoryId | ''>('');

  useEffect(() => {
    function readHash() {
      const id = window.location.hash.slice(1);
      setSelected(serviceCategories.find(item => item.id === id)?.id ?? '');
    }
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, []);

  const categories = selected ? serviceCategories.filter(item => item.id === selected) : serviceCategories;
  return (
    <div className="directory-catalog">
      <div className="directory-filter-list" aria-label="Explore service categories">
        <button type="button" aria-pressed={!selected} onClick={() => setSelected('')}>All categories</button>
        {serviceCategories.map(category => (
          <button key={category.id} type="button" aria-pressed={category.id === selected} onClick={() => setSelected(category.id)}>
            {category.shortName}
          </button>
        ))}
      </div>
      <div className="directory-category-grid">
        {categories.map(category => {
          const href = categoryHref(category.id);
          return (
            <article className="directory-category-card" id={category.id} key={category.id}>
              <Link href={href} className="directory-category-image" aria-label={`Explore ${category.name}`}>
                <DirectoryPhoto image={category.image} alt={category.imageAlt}/>
                <span>{labels[category.id]}</span>
              </Link>
              <div className="directory-category-copy">
                <p className="eyebrow">{category.eyebrow}</p>
                <h2><Link href={href}>{category.name}</Link></h2>
                <p>{category.intro}</p>
                <ul className="directory-offering-list">
                  {servicesInCategory(category.id).map(service => <li key={service.slug}><Link href={serviceHref(service.slug)}>{service.name}</Link></li>)}
                </ul>
                <Link className="button button-outline" href={href}>{category.id === 'psychology' ? 'Explore counselling' : 'Explore these practices'}</Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
