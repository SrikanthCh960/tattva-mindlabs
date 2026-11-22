import type {ReactNode} from 'react';
import Link from 'next/link';
import {ArrowUpRight, Check, Info, Phone, UserRound} from 'lucide-react';
import {DirectoryPhoto} from './directory-photo';
import {DirectoryEnquiry} from './directory-enquiry';
import {ServiceLeadDock} from './service-lead-dock';
import {contact} from '@/lib/content';
import {
  categoryById, categoryHref, counsellingApproaches, serviceHref, servicesInCategory,
  type DirectoryCategory, type DirectoryService,
} from '@/lib/service-directory';

function Breadcrumbs({category, service}: {category: DirectoryCategory; service?: DirectoryService}) {
  return (
    <nav className="directory-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/services/">Services</Link></li>
        <li>{service
          ? <Link href={categoryHref(category.id)}>{category.shortName}</Link>
          : <span aria-current="page">{category.shortName}</span>}</li>
        {service && <li><span aria-current="page">{service.name}</span></li>}
      </ol>
    </nav>
  );
}

function ServiceCards({services}: {services: DirectoryService[]}) {
  const columns = services.length === 1 ? ' directory-service-grid-single' : services.length === 2 ? ' directory-service-grid-two' : '';
  return (
    <div className={'directory-service-grid' + columns}>
      {services.map(service => (
        <article className="directory-service-card" key={service.slug}>
          <Link href={serviceHref(service.slug)} className="directory-service-card-link">
            <DirectoryPhoto image={service.image} alt={service.imageAlt}/>
            <div className="directory-service-card-copy">
              <p>{categoryById(service.categoryId).shortName}</p>
              <h3>{service.name}</h3>
              <p>{service.intro}</p>
              <span className="text-link">Explore this {service.kind === 'counselling' ? 'service' : 'practice'}</span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

function DirectoryHeading({eyebrow, title, children}: {eyebrow: string; title: ReactNode; children?: ReactNode}) {
  return (
    <div className="directory-section-heading">
      <div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>
      {children}
    </div>
  );
}

export function CategoryPage({category}: {category: DirectoryCategory}) {
  const counselling = category.id === 'psychology';
  const services = servicesInCategory(category.id);

  return (
    <div className={'service-directory directory-category-page category-' + category.id}>
      <section className="directory-hero">
        <div className="container">
          <Breadcrumbs category={category}/>
          <div className="directory-hero-grid">
            <div className="directory-hero-copy">
              <p className="eyebrow">{category.eyebrow}</p>
              <h1>{category.name}</h1>
              <p>{category.intro}</p>
              <div className="button-row">
                <a className="button" href="#category-services">Explore the {counselling ? 'services' : 'practices'}</a>
                <a className="button button-outline" href="#enquiry">Enquire with us</a>
              </div>
              <p className="directory-hero-small">{counselling
                ? '2 counselling services · 8 individual therapy approaches · Personal enquiries welcome'
                : services.length + ' individual practices · Personal enquiries welcome'}</p>
            </div>
            <figure>
              <DirectoryPhoto image={category.image} alt={category.imageAlt} sizes="(max-width: 950px) 92vw, 620px" priority/>
              <figcaption>Illustrative imagery. Speak with the team about the setting and format available.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section directory-category-services" id="category-services">
        <div className="container">
          <DirectoryHeading eyebrow="Find what resonates" title={counselling ? 'Room for your conversation.' : 'Explore this part of Tattva.'}>
            <p>{category.description}</p>
          </DirectoryHeading>
          <ServiceCards services={services}/>
        </div>
      </section>
      {counselling && (
        <section className="section directory-category-approaches">
          <div className="container">
            <DirectoryHeading eyebrow="Within individual counselling" title={<>Understand the <em>approaches.</em></>}>
              <p>You do not need to choose a therapy on your own. Discuss the practitioner’s available approaches and how they assess what is appropriate.</p>
            </DirectoryHeading>
            <div className="directory-approach-links">
              {counsellingApproaches.map(approach => (
                <Link key={approach.id} href={serviceHref('individual-counselling') + '#' + approach.id}>
                  {approach.title}<ArrowUpRight size={17} aria-hidden="true"/>
                </Link>
              ))}
            </div>
            <Link className="text-link" href={serviceHref('individual-counselling')}>Learn about individual counselling</Link>
          </div>
        </section>
      )}
      <section className="directory-scope-note">
        <div className="container">
          <Info size={24} aria-hidden="true"/>
          <div>
            <h2>{counselling ? 'Know who you are speaking with.' : 'Understand the experience before beginning.'}</h2>
            <p>{category.note}</p>
            {counselling
              ? <Link href="/about/#practitioners">Ask about your practitioner</Link>
              : <a href="#enquiry">Ask the team a question</a>}
          </div>
        </div>
      </section>
      <DirectoryEnquiry source={category.name} category={category.id}/>
      <ServiceLeadDock title={category.shortName}/>
    </div>
  );
}

function SessionDetails({counselling, cta}: {counselling: boolean; cta: string}) {
  const rows = [
    [counselling ? 'Your practitioner' : 'Practitioner or facilitator', 'Ask about qualifications, experience and the approach offered.'],
    ['Format & location', 'Confirm in-person availability in Hyderabad or ask about online options.'],
    ['Duration & fees', 'The team will share the current details for your chosen session.'],
    ['Appointment process', 'Send an enquiry. An appointment is confirmed personally by the team.'],
  ];
  return (
    <aside className="directory-session-panel" aria-label="Session details">
      <p className="eyebrow">Before you arrange a session</p>
      <h2>Your visit,<br/><em>considered.</em></h2>
      <dl>{rows.map(([name, detail]) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}</dl>
      <a className="button" href="#enquiry">{cta}</a>
      <Link className="text-link" href="/about/#practitioners">About the people behind Tattva</Link>
    </aside>
  );
}

function ServiceQuestions({counselling, suitability}: {counselling: boolean; suitability: string}) {
  const questions = [
    ['Who will guide my session?', 'Ask the team to confirm the practitioner or facilitator, their relevant qualifications and experience, and the approach they offer before arranging your appointment.'],
    ['How long is a session, and what does it cost?', 'Duration and fees depend on the offering and format available. The team will share the current details when you enquire, before you decide to book.'],
    counselling
      ? ['What about confidentiality?', 'Ask the practitioner how confidentiality, its limits, records and consent are handled. You can discuss personal concerns directly; the public enquiry form only asks for contact details and preferences.']
      : ['How do I know whether this is suitable for me?', suitability],
    ['Can I enquire about an online session?', 'Yes. Select your preferred format in the enquiry. The team will confirm whether an online option is available for this particular service or practice.'],
  ];
  return (
    <section className="section directory-faq-section">
      <div className="container directory-faq-grid">
        <div><p className="eyebrow">A little clarity</p><h2>Before your<br/><em>next step.</em></h2></div>
        <div>{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </div>
    </section>
  );
}

function Approaches() {
  return (
    <section className="section directory-approaches-section" id="approaches">
      <div className="container">
        <DirectoryHeading eyebrow="Approaches to discuss" title={<>Different approaches.<br/><em>A considered choice.</em></>}>
          <p>The practitioner explains which approaches they offer and assesses suitability with you. These descriptions introduce the conversation; they are not a self-assessment.</p>
        </DirectoryHeading>
        <div className="directory-approach-grid">
          {counsellingApproaches.map(approach => (
            <article key={approach.id} id={approach.id}><h3>{approach.title}</h3><p>{approach.description}</p></article>
          ))}
        </div>
        <p className="directory-approach-note">You can ask about any of these approaches in your enquiry. The team will confirm the available practitioner and their relevant training.</p>
        <a className="button button-outline" href="#enquiry">Discuss counselling options</a>
      </div>
    </section>
  );
}

export function ServicePage({service}: {service: DirectoryService}) {
  const category = categoryById(service.categoryId);
  const counselling = service.kind === 'counselling';
  const related = servicesInCategory(category.id).filter(item => item.slug !== service.slug).slice(0, 3);
  return (
    <div className={'service-directory directory-detail-page kind-' + service.kind}>
      <section className="directory-hero">
        <div className="container">
          <Breadcrumbs category={category} service={service}/>
          <div className="directory-hero-grid">
            <div className="directory-hero-copy">
              <p className="eyebrow">{category.shortName}</p>
              <h1>{service.name}</h1>
              <p>{service.intro}</p>
              <div className="button-row">
                <a className="button" href="#enquiry">{service.cta}</a>
                <a className="directory-inline-call" href={'tel:' + contact.phoneHref}><Phone size={17} aria-hidden="true"/>Call the team</a>
              </div>
              <div className="directory-hero-reassurance"><Check size={17} aria-hidden="true"/><span>Understand the approach. Ask your questions. Choose your next step.</span></div>
            </div>
            <figure>
              <DirectoryPhoto image={service.image} alt={service.imageAlt} sizes="(max-width: 950px) 92vw, 620px" priority/>
              <figcaption>Illustrative practice imagery. Session setting and format are confirmed with the team.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section directory-detail-section">
        <div className="container directory-detail-grid">
          <div>
            <p className="eyebrow">A closer look</p>
            <h2>{counselling ? 'A conversation that starts with you.' : 'What you can explore.'}</h2>
            <p>{service.description}</p>
            <ul className="directory-focus-list">
              {service.focus.map(item => <li key={item}><Check size={17} aria-hidden="true"/><span>{item}</span></li>)}
            </ul>
            <div className="directory-expectations">
              <h3>What happens next?</h3>
              {service.expectations.map(item => <div key={item}><Check size={17} aria-hidden="true"/><p>{item}</p></div>)}
            </div>
            <div className="directory-limitations">
              {counselling ? <UserRound size={20} aria-hidden="true"/> : <Info size={20} aria-hidden="true"/>}
              <div><h3>{counselling ? 'Assessment, consent and clarity' : 'Scope & suitability'}</h3><p>{service.suitability}</p></div>
            </div>
          </div>
          <SessionDetails counselling={counselling} cta={service.cta}/>
        </div>
      </section>
      {service.slug === 'individual-counselling' && <Approaches/>}
      <ServiceQuestions counselling={counselling} suitability={service.suitability}/>
      <DirectoryEnquiry source={service.name} service={service}/>
      <section className="section directory-related">
        <div className="container">
          <DirectoryHeading eyebrow="Continue exploring" title={counselling ? 'Other counselling support.' : 'Within ' + category.shortName + '.'}>
            <Link className="text-link" href={categoryHref(category.id)}>View the category</Link>
          </DirectoryHeading>
          <ServiceCards services={related}/>
        </div>
      </section>
      <ServiceLeadDock title={service.name}/>
    </div>
  );
}
