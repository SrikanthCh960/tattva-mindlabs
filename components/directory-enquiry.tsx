import {Check, Phone} from 'lucide-react';
import {EnquiryForm} from './enquiry-form';
import {contact} from '@/lib/content';
import type {CategoryId, DirectoryService} from '@/lib/service-directory';

const assurances = [
  'Ask which service or workshop may suit what you’re looking for.',
  'Review your message before sending.',
  'The team confirms availability and appointments personally.',
];

export function DirectoryEnquiry({
  source, category, service,
}: {source: string; category?: CategoryId; service?: DirectoryService}) {
  const initialCategory = service?.categoryId ?? category;
  return (
    <section className="section directory-enquiry-section" aria-label="Enquire with Tattva">
      <div className="container directory-enquiry-grid">
        <div className="directory-enquiry-copy">
          <p className="eyebrow">Let’s make the next step simple</p>
          <h2>A conversation.<br/><em>A little clarity.</em></h2>
          <p>{service
            ? 'Interested in ' + service.name + '? Share your contact details and preferences. We’ll help you understand the available format, practitioner or facilitator, duration and fees.'
            : 'Tell us what interests you. We’ll explain the available options and help you understand where to begin.'}</p>
          <ul className="directory-assurance-list">
            {assurances.map(point => <li key={point}><Check size={18} aria-hidden="true"/><span>{point}</span></li>)}
          </ul>
          <a className="directory-phone-link" href={'tel:' + contact.phoneHref}>
            <Phone size={20} aria-hidden="true"/><span>Prefer to speak?<strong>{contact.phone}</strong></span>
          </a>
          <p className="directory-enquiry-location">{contact.address}<br/>Please confirm your appointment and venue before visiting.</p>
        </div>
        <EnquiryForm
          source={source}
          initialCategory={initialCategory}
          initialInterest={service?.name}
          initialType={initialCategory === 'psychology' ? 'counselling' : 'consultation'}
        />
      </div>
    </section>
  );
}
