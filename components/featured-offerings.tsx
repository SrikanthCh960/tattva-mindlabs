import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {DirectoryPhoto} from './directory-photo';
import {featuredPractices, featuredServices, type FeaturedOffering} from '@/lib/featured-offerings';

export function FeaturedOfferingGrid({
  offerings, kind,
}: {offerings: FeaturedOffering[]; kind: 'service' | 'practice'}) {
  return (
    <div className={`offering-grid offering-grid-${kind}`}>
      {offerings.map(item => (
        <article className="offering-card" key={item.href}>
          <Link href={item.href} className="offering-card-link" aria-label={`Explore ${item.title}`}>
            <DirectoryPhoto image={item.image} alt={item.alt}/>
            <div className="offering-card-copy">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="offering-card-cta">View {kind}<ArrowUpRight size={17} aria-hidden="true"/></span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

export function HomeOfferings() {
  return (
    <div id="home-offerings">
      <section className="section home-offerings-section" id="home-services" aria-labelledby="home-services-heading">
        <div className="container">
          <div className="section-heading split-heading">
            <div><p className="eyebrow">Find your place to begin</p><h2 id="home-services-heading">Services</h2></div>
            <p>Explore three pathways to support, reflection and personal growth.</p>
          </div>
          <FeaturedOfferingGrid offerings={featuredServices} kind="service"/>
          <div className="home-offerings-action"><Link className="button" href="/services/">View all Services</Link></div>
        </div>
      </section>
      <section className="section home-offerings-section home-practices-section" id="home-practices" aria-labelledby="home-practices-heading">
        <div className="container">
          <div className="section-heading split-heading">
            <div><p className="eyebrow">Make room for yourself</p><h2 id="home-practices-heading">Featured practices</h2></div>
            <p>Explore three individual experiences from across Tattva’s services.</p>
          </div>
          <FeaturedOfferingGrid offerings={featuredPractices} kind="practice"/>
          <div className="home-offerings-action"><Link className="button" href="/practices/">Explore featured practices</Link></div>
        </div>
      </section>
    </div>
  );
}
