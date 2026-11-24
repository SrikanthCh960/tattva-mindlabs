'use client';

import {useEffect, useState} from 'react';

export function usePastSection(sectionId?: string) {
  const [pastSection, setPastSection] = useState(false);

  useEffect(() => {
    if (!sectionId) return;
    const section = document.getElementById(sectionId);
    if (!section || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(([entry]) => {
      setPastSection(entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(section);
    return () => {
      observer.disconnect();
      setPastSection(false);
    };
  }, [sectionId]);

  return !sectionId || pastSection;
}
