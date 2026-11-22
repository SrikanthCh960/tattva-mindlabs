import type {Metadata} from 'next';
import Link from 'next/link';
import {DirectoryCatalog} from '@/components/directory-catalog';
import {DirectoryEnquiry} from '@/components/directory-enquiry';
import {ServiceLeadDock} from '@/components/service-lead-dock';

const description = 'Explore counselling, energy and rituals, guided inner exploration, and body and lifestyle wellbeing. Understand the options, then take a next step that feels considered.';

export const metadata: Metadata = {
  title: 'Counselling, practices & wellbeing',
  description: 'Explore Psychology & Counselling, Energy & Ritual Practices, Guided Inner Exploration & Personal Growth, and Body & Lifestyle Wellbeing at Tattva Mindlabs.',
};

export default function Services() {
  return (
    <div className="service-directory directory-overview">
      <section className="directory-intro">
        <div className="container">
          <nav className="directory-breadcrumbs" aria-label="Breadcrumb">
            <ol><li><Link href="/">Home</Link></li><li><span aria-current="page">Services</span></li></ol>
          </nav>
          <p className="eyebrow">Care. Reflection. Conscious living.</p>
          <h1>Find a place<br/>to <em>begin.</em></h1>
          <div className="directory-intro-bottom">
            <p>{description}</p>
            <div className="button-row">
              <a className="button" href="#directory">Explore the categories</a>
              <a className="button button-outline" href="#enquiry">Help me choose</a>
            </div>
          </div>
        </div>
      </section>
      <section className="section directory-categories-section" id="directory">
        <div className="container"><DirectoryCatalog/></div>
      </section>
      <section className="directory-workshop-link">
        <div className="container">
          <div>
            <p className="eyebrow">Looking for a shared experience?</p>
            <h2>Discover <em>ANTARAA.</em></h2>
            <p>Explore our signature workshop and the experiences included in its confirmed agenda.</p>
          </div>
          <Link className="button button-outline" href="/programs/antaraa/">Discover the workshop</Link>
        </div>
      </section>
      <DirectoryEnquiry source="Services"/>
      <ServiceLeadDock title="Find your next step"/>
    </div>
  );
}
