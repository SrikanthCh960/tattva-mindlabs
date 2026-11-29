'use client';

import {Suspense, useEffect, useRef, useState} from 'react';
import type {FormEvent} from 'react';
import {CheckCircle2, Mail, MessageCircle, Phone} from 'lucide-react';
import {useSearchParams} from 'next/navigation';
import {contact, solutions} from '@/lib/content';
import {directoryServices, interestAliases, serviceCategories, servicesInCategory} from '@/lib/service-directory';
import type {CategoryId} from '@/lib/service-directory';

const types = {
  consultation: 'A session or practice',
  counselling: 'Counselling',
  antaraa: 'ANTARAA',
  programme: 'Workshops',
  product: 'A product',
  volunteer: 'Volunteering',
  general: 'A general enquiry',
};
type EnquiryType = keyof typeof types;

const noInterest = 'I’m not sure yet';
const otherInterests = ['ANTARAA', 'Artisanal Bath Salts', 'Divine Vibrance', ...solutions.map(solution => solution.name)];

type EnquiryProps = {
  initialCategory?: CategoryId;
  initialInterest?: string;
  initialType?: EnquiryType;
  source?: string;
};

export function EnquiryForm(props: EnquiryProps) {
  return (
    <div className="service-enquiry-anchor" id="enquiry" tabIndex={-1} aria-labelledby="enquiry-title">
      <Suspense fallback={<EnquiryFields {...props}/>}>
        <QueryEnquiry {...props}/>
      </Suspense>
    </div>
  );
}

function QueryEnquiry(props: EnquiryProps) {
  const search = useSearchParams();
  return <EnquiryFields {...props} search={search?.toString()}/>;
}

function EnquiryFields({
  initialCategory, initialInterest = noInterest, initialType = 'consultation',
  source = 'Contact page', search,
}: EnquiryProps & {search?: string}) {
  const [type, setType] = useState<EnquiryType>(initialType);
  const [interest, setInterest] = useState(initialInterest);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const queryType = params.get('type');
    const queryInterest = params.get('interest');
    const name = queryInterest ? interestAliases[queryInterest] ?? queryInterest : initialInterest;
    const service = directoryServices.find(item => item.name === name);
    const defaultType = queryType && Object.hasOwn(types, queryType) ? queryType as EnquiryType : initialType;
    const legacyRegression = queryInterest === 'Inner-Child Healing & Womb Regression';

    setType(service?.kind === 'counselling' ? 'counselling' : defaultType);
    setInterest(
      queryType === 'antaraa' ? 'ANTARAA'
      : legacyRegression ? noInterest
      : service?.name ?? (otherInterests.includes(name) ? name : queryType === 'product' ? 'Artisanal Bath Salts' : initialInterest),
    );
    setMessage('');
  }, [search, initialInterest, initialType]);

  useEffect(() => {
    if (message) result.current?.focus();
  }, [message]);

  const isProduct = type === 'product';
  const isWorkshop = type === 'antaraa';
  const showDirectory = !isProduct && !isWorkshop;
  const relatedInterests = isProduct ? otherInterests.slice(1, 3) : isWorkshop ? [otherInterests[0]] : otherInterests;

  function changeType(nextType: EnquiryType) {
    setType(nextType);
    if (nextType === 'counselling') {
      setInterest('Individual Counselling');
    } else if (nextType === 'antaraa' || nextType === 'product') {
      setInterest(nextType === 'antaraa' ? 'ANTARAA' : 'Artisanal Bath Salts');
    } else if (!showDirectory) {
      setInterest(noInterest);
    }
  }

  function changeInterest(name: string) {
    setInterest(name);
    const service = directoryServices.find(item => item.name === name);
    if (service) {
      setType(service.kind === 'counselling' ? 'counselling' : 'consultation');
    }
  }

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) return;
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) ?? '').trim();
    const queryCategory = new URLSearchParams(search).get('category');
    const sourceCategory = serviceCategories.find(item => item.id === queryCategory)?.id ?? initialCategory;
    const selectedService = directoryServices.find(item => item.name === interest);
    const categoryId = selectedService?.categoryId ??
      (type === 'counselling' ? 'psychology' : type === 'consultation' ? sourceCategory : undefined);
    const categoryName = serviceCategories.find(item => item.id === categoryId)?.name;
    setMessage([
      'Hello Tattva Mindlabs,',
      `I would like to enquire about ${interest === noInterest ? 'the available options' : interest}.`,
      `Enquiry: ${type === 'programme' ? 'workshop' : type}`,
      categoryName && `Category: ${categoryName}`,
      `Name: ${field('name')}`,
      field('phone') && `Mobile: ${field('phone')}`,
      field('email') && `Email: ${field('email')}`,
      `From: ${source}`,
      'Please share the practitioner or facilitator details, availability, duration and fees. Thank you.',
    ].filter(Boolean).join('\n'));
  }

  const whatsapp = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent('Tattva enquiry — ' + interest)}&body=${encodeURIComponent(message)}`;

  return (
    <div className="enquiry-card service-enquiry-card">
      <p className="eyebrow">A simple place to begin</p>
      <h2 id="enquiry-title">Let’s find your<br/><em>next step.</em></h2>
      <p className="form-intro">Share your contact details and tell us what you’re interested in.</p>
      {interest !== noInterest && (
        <p className="enquiry-selection"><CheckCircle2 size={17} aria-hidden="true"/><span>Your interest: <strong>{interest}</strong></span></p>
      )}
      <form onSubmit={prepare} onChange={() => message && setMessage('')}>
        <div className="form-grid">
          <label>Your name <span>*</span><input name="name" autoComplete="name" placeholder="Full name" pattern={String.raw`.*\S.*`} required maxLength={100}/></label>
          <label>Mobile number<input name="phone" type="tel" autoComplete="tel" placeholder="Your mobile number" pattern={String.raw`[+ \(\)\-]*(?:[0-9][ \(\)\-]*){8,15}`} title="Please enter a valid mobile number." aria-describedby="enquiry-contact-note" required={!email.trim()} maxLength={20}/></label>
          <label className="full-width">Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" aria-describedby="enquiry-contact-note" value={email} onChange={event => setEmail(event.target.value)} maxLength={160}/></label>
          <p className="full-width enquiry-contact-note" id="enquiry-contact-note">Enter a mobile number or email so we can reply.</p>
          <label className="full-width">I’m interested in
            <select name="type" value={type} onChange={event => changeType(event.target.value as EnquiryType)}>
              {Object.entries(types).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </label>
          <label className="full-width">Service or area of interest
            <select name="interest" value={interest} onChange={event => changeInterest(event.target.value)}>
              <option>{noInterest}</option>
              {showDirectory && serviceCategories.map(item => (
                <optgroup key={item.id} label={item.name}>
                  {servicesInCategory(item.id).map(service => <option key={service.slug}>{service.name}</option>)}
                </optgroup>
              ))}
              {!showDirectory && relatedInterests.map(item => <option key={item}>{item}</option>)}
              {showDirectory && <optgroup label="Other interests">{relatedInterests.map(item => <option key={item}>{item}</option>)}</optgroup>}
            </select>
          </label>
        </div>
        <p className="form-privacy">Please keep this enquiry to contact details and preferences. You can discuss personal matters directly with the team.</p>
        <button className="button form-submit" type="submit">Review my message</button>
        <p className="form-bottom-note">Review your message, then send it by WhatsApp or email.</p>
      </form>
      {message && <div ref={result} tabIndex={-1} className="enquiry-ready" aria-live="polite">
        <div><CheckCircle2 size={24}/><h3>Your enquiry is ready to send.</h3></div>
        <p>Choose how you’d like to contact us. Your message hasn’t been sent yet.</p>
        <p className="enquiry-message-preview">{message}</p>
        <div className="button-row">
          <a className="button" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Continue on WhatsApp</a>
          <a className="button button-outline" href={mailto}><Mail size={18}/>Open email</a>
        </div>
        <button type="button" className="enquiry-edit" onClick={() => setMessage('')}>Edit my details</button>
      </div>}
      <a className="enquiry-call" href={`tel:${contact.phoneHref}`}><Phone size={17} aria-hidden="true"/>Prefer to speak? Call {contact.phone}</a>
    </div>
  );
}
