import Image from 'next/image';
import { BookOpen, BriefcaseBusiness, Download, FolderGit2, Github, Languages, Linkedin, Mail, MapPin, Youtube } from 'lucide-react';
import { LINKEDIN_URL, YOUTUBE_URL } from '@/lib/social';
import type { SiteConfig } from '@/lib/types';
import type { PublicProfile } from '@/lib/github-profile';
import type { Dict } from '@/lib/locale';
import { LanguageChart, GitHubActivity } from './GitHubActivity';
import ContactModal from './ContactModal';
import AboutProfile from './AboutProfile';

type Props = { site: SiteConfig; dict: Dict; locale: 'es' | 'en'; profile: PublicProfile | null; count: number };

export default function Hero({ site, dict, locale, profile, count }: Props) {
  const es = locale === 'es';
  const email = site.social.email || 'lucas@santillan.pro';
  return <>
    <header className="dev-header" id="top">
      <nav className="dev-width">
        <a href="#top" className="handle"><Github size={24}/> lucast1574</a>
        <div className="dev-tabs">
          <a href="#about"><BookOpen/>{es ? 'Perfil' : 'Overview'}</a>
          <a href="#experience"><BriefcaseBusiness/>{es ? 'Experiencia' : 'Experience'}</a>
          <a href="#work"><FolderGit2/>{dict.projects}<span>{count}</span></a>
        </div>
        <a className="switch-lang" href={es ? '/en' : '/?lang=es'} hrefLang={es ? 'en' : 'es'}><Languages size={17}/>{es ? 'English' : 'Español'}</a>
      </nav>
    </header>
    <div className="dev-width dev-overview" id="about">
      <aside className="dev-profile">
        <Image className="dev-photo" priority unoptimized src="/lucas-santillan.jpg" alt="Lucas Santillan" width={480} height={480} />
        <div>
          <h1>{site.profile.name || 'Lucas Santillan'}</h1>
          <p>{site.profile.role || dict.role}</p>
        </div>
        <div className="dev-actions">
          <a className="cv-button" href={'/Lucas-Santillan-' + locale + '.pdf'} download><Download size={17}/>{es ? 'Descargar CV' : 'Download CV'}</a>
          <ContactModal site={site} dict={dict} className="dev-contact"><Mail size={17}/>{es ? 'Contactar' : 'Contact'}</ContactModal>
        </div>
        <div className="dev-links">
          <span><MapPin/>Lima, Perú</span>
          <a href={'mailto:' + email}><Mail/>{email}</a>
          <a href={site.social.linkedin || LINKEDIN_URL}><Linkedin/>LinkedIn</a>
          <a href={site.social.github || 'https://github.com/lucast1574'}><Github/>lucast1574</a>
          <a href={YOUTUBE_URL}><Youtube/>@lucast5740</a>
          <a className="print-link" href="https://lucas.santillan.pro">lucas.santillan.pro</a>
        </div>
      </aside>
      <div className="dev-feed">
        <section className="readme">
          <div className="file-title"><BookOpen size={16}/> lucast1574 <span>/</span> README.md</div>
          <div className="readme-content">
            <h2>{es ? 'Desarrollo full stack y móvil' : 'Full-stack & mobile development'}</h2>
            <p>{site.profile.bio || (es ? 'En Leasy conecté las visitas de campo con el panel de operaciones. En Nexode desarrollé herramientas para desplegar aplicaciones y seguir su estado desde el móvil.' : 'At Leasy, I connected field visits to the operations dashboard. At Nexode, I built tools to deploy applications and track them from a phone.')}</p>
            <p className="job-status"><span/>{es ? 'Busco un puesto a tiempo completo' : 'Open to full-time roles'}</p>
            {site.workingOn && <p>{dict.workingOn} · {site.workingOn.title}</p>}
            {profile && <LanguageChart languages={profile.languages} es={es}/>}
          </div>
        </section>
        {profile && <GitHubActivity days={profile.days} es={es}/>}
        <AboutProfile locale={locale}/>
      </div>
    </div>
  </>;
}
