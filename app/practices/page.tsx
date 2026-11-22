import type {Metadata} from 'next';
import {PageIntro} from '@/components/sections';
import {FeaturedOfferingGrid} from '@/components/featured-offerings';
import {ServiceLeadDock} from '@/components/service-lead-dock';
import {featuredPractices} from '@/lib/featured-offerings';

const description = 'Explore Ice Baths, Reiki Healing and Past Life Regression. Learn what each experience involves before choosing your next step.';
export const metadata: Metadata = {title: 'Practices', description};

export default function Practices() {
  return <>
    <PageIntro eyebrow="Find a practice that speaks to you" title="Practices" description={description}/>
    <section className="section practices-directory" id="practices-directory" aria-label="Featured practices">
      <div className="container"><FeaturedOfferingGrid offerings={featuredPractices} kind="practice"/></div>
    </section>
    <ServiceLeadDock title="Explore a practice" href="/contact/?type=consultation#enquiry" discoveryId="practices-directory"/>
  </>;
}
