'use client';

import {useEffect, useState} from 'react';
import {MessageCircle, Phone} from 'lucide-react';
import {contact} from '@/lib/content';
import {usePastSection} from './use-past-section';

export function ServiceLeadDock({
  title, href = '#enquiry', afterSectionId,
}: {title: string; href?: string; afterSectionId?: string}) {
  const [formVisible, setFormVisible] = useState(false);
  const pastSection = usePastSection(afterSectionId);
  const hidden = formVisible || !pastSection;

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const form = document.getElementById('enquiry');
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), {threshold: 0.12});
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      className={'service-lead-dock' + (afterSectionId ? ' home-service-lead-dock' : '') + (hidden ? ' is-hidden' : '')}
      aria-label={'Quick enquiry for ' + title}
      aria-hidden={hidden}
      inert={hidden}
    >
      <div><small>Your next step</small><strong>{title}</strong></div>
      <a href={href} className="button"><MessageCircle size={17} aria-hidden="true"/>Enquire</a>
      <a href={'tel:' + contact.phoneHref} className="dock-call">
        <Phone size={17} aria-hidden="true"/><span>Call us</span>
      </a>
    </aside>
  );
}
