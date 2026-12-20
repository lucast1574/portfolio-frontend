import Image from 'next/image';
import { Download, Github, Linkedin, Mail, MapPin, Youtube } from 'lucide-react';
import { LINKEDIN_URL, YOUTUBE_URL } from '@/lib/social';
import type { SiteConfig } from '@/lib/types';
import type { PublicProfile } from '@/lib/github-profile';
import type { Dict } from '@/lib/locale';
import GitHubActivity from './GitHubActivity';
import ContactModal from './ContactModal';
import AboutProfile from './AboutProfile';

type Props = { site: SiteConfig; dict: Dict; locale: 'es' | 'en'; profile: PublicProfile | null; projectIds: string[] };

export default function Hero({ site, dict, locale, profile, projectIds }: Props) {
  const es = locale === 'es';
  const email = site.social.email || 'lucas@santillan.pro';
  const [first, ...rest] = (site.profile.name || 'Lucas Santillan').trim().split(/\s+/);
  return <>
    <header className="dev-header dev-width" id="top">
      <nav>
        <a href="#top" className="brand-mark" aria-label="Lucas Santillan">LS<span>.</span></a>
        <a href="#experience">{es ? 'Experiencia' : 'Experience'}</a>
        <a href="#work">{dict.projects} <sup>{projectIds.length}</sup></a>
        <a className="switch-lang" href={es ? '/en' : '/?lang=es'} hrefLang={es ? 'en' : 'es'}>{es ? 'EN' : 'ES'}</a>
      </nav>
    </header>
    <div className="dev-width dev-overview" id="about">
      <section className="dev-profile">
        <div className="hero-grid" aria-hidden="true"/>
        <div className="signature">
          <p className="role">{site.profile.role === "Full Stack Developer" ? (es ? "Desarrollo full stack y móvil" : "Full-stack & mobile development") : site.profile.role || dict.role}</p>
          <h1>{first} <em>{rest.join(' ')}</em></h1>
        </div>
        <div className="portrait">
          <div className="trajectory" aria-hidden="true"/>
          <Image className="dev-photo" priority unoptimized src="/lucas-santillan.jpg" alt="Lucas Santillan" width={480} height={480} />
        </div>
        <div className="readme-content">
          <p>{site.profile.bio || (es ? 'En Leasy conecté las visitas de campo con el panel de operaciones. En Nexode desarrollé herramientas para desplegar aplicaciones y seguir su estado desde el móvil.' : 'At Leasy, I connected field visits to the operations dashboard. At Nexode, I built tools to deploy applications and track them from a phone.')}</p>
          <p className="job-status"><span/>{es ? 'Busco un puesto a tiempo completo' : 'Open to full-time roles'}</p>
          {site.workingOn && <p>{dict.workingOn} · {site.workingOn.title}</p>}
        </div>
        <div className="dev-actions">
          <a className="cv-button" href={'/Lucas-Santillan-' + locale + '.pdf'} download><Download size={17}/>{es ? 'Descargar CV' : 'Download CV'}</a>
          <ContactModal site={site} dict={dict} className="dev-contact"><Mail size={17}/>{es ? 'Contactar' : 'Contact'}</ContactModal>
        </div>
        <div className="dev-links">
          <span><MapPin/>Lima, Perú</span>
          <a target="_blank" rel="noopener noreferrer" href={'mailto:' + email}><Mail/>{email}</a>
          <a target="_blank" rel="noopener noreferrer" href={site.social.linkedin || LINKEDIN_URL}><Linkedin/>LinkedIn</a>
          <a target="_blank" rel="noopener noreferrer" href={site.social.github || 'https://github.com/lucast1574'}><Github/>lucast1574</a>
          <a target="_blank" rel="noopener noreferrer" href={YOUTUBE_URL}><Youtube/>@lucast5740</a>
          <a className="print-link" href="https://lucas.santillan.pro">lucas.santillan.pro</a>
        </div>
      </section>
      <div className="dev-feed">
        <GitHubActivity initial={profile} es={es} projectIds={projectIds}/>
        <AboutProfile locale={locale}/>
      </div>
    </div>
  </>;
}
