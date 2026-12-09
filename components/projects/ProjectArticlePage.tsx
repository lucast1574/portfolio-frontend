import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowDown } from 'lucide-react';
import type { CSSProperties } from 'react';
import ProjectLinks, { ProjectPrimaryLink } from '@/components/ProjectLinks';
import ProjectLogo from '@/components/ProjectLogo';
import { messages } from '@/lib/locale';
import { projectArticlePath, type ProjectLocale } from '@/lib/project-article';
import { getProjectArticle } from '@/lib/project-content';
import { ORIGIN, PROFILE_IMAGE_URL } from '@/lib/seo';
import styles from './ProjectArticlePage.module.css';

export async function projectArticleMetadata(slug: string, locale: ProjectLocale): Promise<Metadata> {
  const entry = await getProjectArticle(slug, locale);
  if (!entry) notFound();

  const { project, article, otherLocale } = entry;
  const url = ORIGIN + projectArticlePath(locale, slug);
  const title = article.title + ' | Lucas Santillan';
  const description = article.summary;
  const languages = otherLocale ? {
    es: ORIGIN + projectArticlePath('es', slug),
    en: ORIGIN + projectArticlePath('en', slug),
    'x-default': ORIGIN + projectArticlePath('es', slug),
  } : { [locale]: url };
  const image = project.screenshots[0]?.url || PROFILE_IMAGE_URL;

  return {
    title,
    description,
    authors: [{ name: 'Lucas Santillan', url: ORIGIN + '/#about' }],
    alternates: { canonical: url, languages },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
    openGraph: {
      title, description, url, type: 'article', siteName: 'Lucas Santillan',
      locale: locale === 'es' ? 'es_PE' : 'en_US',
      alternateLocale: otherLocale === 'es' ? 'es_PE' : otherLocale === 'en' ? 'en_US' : undefined,
      authors: [ORIGIN + '/#about'], images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export async function ProjectArticlePage({ slug, locale }: { slug: string; locale: ProjectLocale }) {
  const entry = await getProjectArticle(slug, locale);
  if (!entry) notFound();

  const { project, article, otherLocale } = entry;
  const spanish = locale === 'es';
  const dict = messages[locale];
  const home = spanish ? '/' : '/en';
  const url = ORIGIN + projectArticlePath(locale, slug);
  const title = article.title;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting', '@id': url + '#article', mainEntityOfPage: url, url,
        headline: title, description: article.summary, inLanguage: locale,
        author: { '@type': 'Person', '@id': ORIGIN + '/#lucas-santillan', name: 'Lucas Santillan', url: ORIGIN + '/#about' },
        image: [project.thumbnail, ...project.screenshots.map(({ url: image }) => image)].filter(Boolean),
        about: { '@type': 'SoftwareApplication', name: project.i18n.name, url: project.links.web || undefined },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Lucas Santillan', item: ORIGIN + home },
          { '@type': 'ListItem', position: 2, name: project.i18n.name, item: url },
        ],
      },
    ],
  };
  const hasLinks = Object.values(project.links).some(Boolean) || project.repos.some(({ isPublic }) => isPublic);

  return (
    <main className={styles.page} style={{ '--project-accent': project.color || 'var(--lime)' } as CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <nav className={styles.navigation} aria-label={spanish ? 'Navegación del artículo' : 'Article navigation'}>
        <a href={home + '#work'}><ArrowLeft size={18} aria-hidden="true" />{spanish ? 'Todos los proyectos' : 'All projects'}</a>
        {otherLocale && <a href={projectArticlePath(otherLocale, slug)} lang={otherLocale} hrefLang={otherLocale}>{spanish ? 'English' : 'Español'}</a>}
      </nav>
      <article>
        <header className={styles.masthead}>
          <h1>{title}</h1>
          <div className={styles.intro}>
            <p>{article.summary}</p>
            {project.links.web
              ? <ProjectPrimaryLink project={project} dict={dict} />
              : hasLinks && <a href="#enlaces">{spanish ? 'Enlaces del proyecto' : 'Project links'}<ArrowDown size={18} aria-hidden="true" /></a>}
          </div>
          <p className={styles.byline}>
            {spanish ? 'Por' : 'By'} <a href={home + '#about'}>Lucas Santillan</a>
            {project.year && <span>{spanish ? 'Proyecto de' : 'Project from'} {project.year}</span>}
          </p>
        </header>
        <div className={styles.reading}>
          <figure className={styles.logo}>
            <ProjectLogo slug={project.slug} name={project.i18n.name} thumbnail={project.thumbnail} locale={locale} />
          </figure>
          <div className={styles.body}>
            {article.blocks.map(({ heading, text }, index) => heading ? <h2 key={index}>{text}</h2> : <p key={index}>{text}</p>)}
          </div>
          {project.tech.length > 0 && <aside className={styles.stack}>
            <h2>{spanish ? 'Tecnologías' : 'Technologies'}</h2>
            <ul>{project.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul>
          </aside>}
        </div>
        {project.screenshots.length > 0 && <div className={styles.figures}>
          {project.screenshots.map(({ url: image, caption }, index) => (
            <figure key={image + index}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} loading="lazy" decoding="async" alt={caption || project.i18n.name} />
              {caption && <figcaption>{caption}</figcaption>}
            </figure>
          ))}
        </div>}
        {hasLinks && <section className={styles.links} id="enlaces">
          <h2>{spanish ? 'Explora el proyecto' : 'Explore the project'}</h2>
          <ProjectLinks project={project} dict={dict} />
        </section>}
      </article>
      <footer className={styles.footer}><a href={home + '#work'}><ArrowLeft size={18} aria-hidden="true" />{spanish ? 'Volver al portafolio' : 'Back to the portfolio'}</a></footer>
    </main>
  );
}
