'use client';

import {useEffect, useState} from 'react';
import {MessageCircle, Phone} from 'lucide-react';
import {contact} from '@/lib/content';

export function ServiceLeadDock({
  title, href = '#enquiry', discoveryId,
}: {title: string; href?: string; discoveryId?: string}) {
  const [discoveryVisible, setDiscoveryVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const form = document.getElementById('enquiry');
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), {threshold: 0.12});
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!discoveryId || typeof IntersectionObserver === 'undefined') return;
    const discovery = document.getElementById(discoveryId);
    if (!discovery) return;
    const observer = new IntersectionObserver(([entry]) => setDiscoveryVisible(entry.isIntersecting), {rootMargin: '40px 0px'});
    observer.observe(discovery);
    return () => observer.disconnect();
  }, [discoveryId]);

  return (
    <aside
      className={'service-lead-dock' + (formVisible ? ' is-hidden' : '') + (discoveryVisible ? ' is-discovery-visible' : '')}
      aria-label={'Quick enquiry for ' + title}
      aria-hidden={formVisible}
      inert={formVisible}
    >
      <div><small>Your next step</small><strong>{title}</strong></div>
      <a href={href} className="button"><MessageCircle size={17} aria-hidden="true"/>Enquire</a>
      <a href={'tel:' + contact.phoneHref} className="dock-call">
        <Phone size={17} aria-hidden="true"/><span>Call us</span>
      </a>
    </aside>
  );
}
