import ProjectLogo from '@/components/ProjectLogo';
import { ProjectPrimaryLink } from '@/components/ProjectLinks';
import { messages } from '@/lib/locale';
import { parseProjectArticle, projectArticlePath, type ProjectLocale } from '@/lib/project-article';
import type { Project } from '@/lib/types';
import styles from './ProjectIndex.module.css';

export default function ProjectIndex({ projects, locale }: { projects: Project[]; locale: ProjectLocale }) {
  const dict = messages[locale];

  return (
    <section id="all-projects" className={styles.index} aria-labelledby="all-projects-heading">
      <h3 id="all-projects-heading">{dict.allProjects}</h3>
      <ul className={styles.list}>
        {projects.map((project) => {
          const { name, tagline, longDescription } = project.i18n;
          const website = project.links.web;
          const articlePath = parseProjectArticle(longDescription) ? projectArticlePath(locale, project.slug) : undefined;
          const logo = <ProjectLogo slug={project.slug} name={name} thumbnail={project.thumbnail} locale={locale} />;

          return (
            <li key={project.id} className={styles.entry}>
              {website ? (
                <a className={styles.logo} href={website} target="_blank" rel="noopener noreferrer" aria-label={`${dict.viewSite}: ${name}`}>
                  {logo}
                </a>
              ) : <span className={styles.logo}>{logo}</span>}
              <div className={styles.details}>
                <h4>{name}</h4>
                {tagline && <p>{tagline}</p>}
              </div>
              <ProjectPrimaryLink project={project} dict={dict} articlePath={articlePath} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
