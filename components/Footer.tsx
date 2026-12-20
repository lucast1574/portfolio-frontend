'use client';

import { ArrowUp, ArrowUpRight } from 'lucide-react';
import CvLink from './CvLink';
import ContactModal from '@/components/ContactModal';
import { LINKEDIN_URL } from '@/lib/social';
import type { Dict } from '@/lib/locale';
import type { SiteConfig } from '@/lib/types';

export default function Footer({ dict, site }: { dict: Dict; site: SiteConfig }) {
  const isSpanish = dict.selected === 'Trabajo seleccionado';
  return (
    <>
      <section id="contact" className="contact-section">
        <div className="contact-inner">
          <span className="section-kicker">{dict.connect}</span>
          <h2 className="contact-title">{isSpanish ? 'Busco sumarme a' : 'I’d love to join'} <em>{isSpanish ? 'tu equipo' : 'your team'}</em></h2>
          <p>{isSpanish ? 'Me interesan puestos de desarrollo full stack o móvil a tiempo completo.' : 'I’m looking for a full-time role in full-stack or mobile development.'}</p>
          <div className="dev-actions">
            <ContactModal dict={dict} site={site} className="dev-contact">{isSpanish ? 'Envíame un mensaje' : 'Send me a message'} <ArrowUpRight size={18} /></ContactModal>
            <CvLink locale={isSpanish ? 'es' : 'en'}/>
          </div>
          <div className="contact-alternatives">
            <span>{isSpanish ? 'También podemos conectar en' : 'You can also find me on'}</span>
            <a href={site.social.linkedin || LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
            <a href={site.social.github || 'https://github.com/lucast1574'} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
            {site.social.email && <a target="_blank" rel="noopener noreferrer" href={`mailto:${site.social.email}`}>{isSpanish ? 'Correo' : 'Email'} <ArrowUpRight size={15} /></a>}
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="site-footer-inner">
          <span>{dict.rights} · {new Date().getFullYear()}</span>
          <span>{isSpanish ? 'Diseñado y desarrollado por Lucas' : 'Designed and developed by Lucas'}</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}><ArrowUp size={15} /> {dict.backToTop}</button>
        </div>
      </footer>
    </>
  );
}
