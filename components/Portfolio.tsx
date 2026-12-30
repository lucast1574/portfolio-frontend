import BrandEntrance from './BrandEntrance';
import { fetchPortfolio } from '@/lib/portfolio';
import { messages } from '@/lib/locale';
import Hero from './Hero';
import ProjectCard from './ProjectCard';
import Footer from './Footer';
import Konami from './Konami';
import { getPublicProfile } from '@/lib/github-profile';
import './developer.css';
import CreatorChannel from './CreatorChannel';
import ProfileSchema from './ProfileSchema';
import DocumentLocale from './DocumentLocale';

export default async function Portfolio({ locale }: { locale: "es" | "en" }) {
  const [{ projects, site }, profile] = await Promise.all([fetchPortfolio(locale), getPublicProfile()]);
  const dict = messages[locale];

  return (
    <main className="relative portfolio-motion developer" lang={locale}>
      <a className="skip-content" href="#about">{locale === "es" ? "Ir al contenido" : "Skip to content"}</a>
      <DocumentLocale locale={locale} />
      <BrandEntrance locale={locale} />
      <ProfileSchema locale={locale} site={site} projects={projects} />
      <Konami />
      <Hero site={site} dict={dict} locale={locale} profile={profile} projectIds={projects.map(p => p.id)} />

      {projects.length > 0 && (
        <section id="work" className="work-section">
          <h2 className="dev-heading">{dict.projects} <span>{projects.length}</span></h2>
          <div id="all-projects" className="project-list">
            {projects.map((p, i) => <ProjectCard key={p.id} project={p} dict={dict} index={i} locale={locale} />)}
          </div>
        </section>
      )}

      <CreatorChannel locale={locale} />
      <Footer dict={dict} site={site} locale={locale} />
    </main>
  );
}
