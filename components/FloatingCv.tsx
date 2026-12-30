'use client';

import { useEffect, useState } from 'react';
import { ViewCv } from './CvLink';

export default function FloatingCv({ locale }: { locale: 'es' | 'en' }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.dev-profile .dev-actions');
    const contact = document.getElementById('contact');
    if (!hero || !contact) return;
    const observer = new IntersectionObserver(() => {
      setVisible(hero.getBoundingClientRect().bottom <= 0 && contact.getBoundingClientRect().top >= window.innerHeight);
    });
    observer.observe(hero);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return visible ? <ViewCv locale={locale} floating /> : null;
}
