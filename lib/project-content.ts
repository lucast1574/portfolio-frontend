import { pearpetuals } from './pearpetuals';
import { alternative } from './alternative';
import { cateyes } from './cateyes';
import { cache } from 'react';
import { gql, PROJECT_QUERY, PROJECTS_QUERY } from '@/lib/gql';
import { parseProjectArticle, type ProjectLocale } from '@/lib/project-article';
import type { Project } from '@/lib/types';

const caseStudies = new Map([
  ['pearpetuals', pearpetuals],
  ['alternative', alternative],
  ['cateyes', cateyes],
]);

// Keep the live ID feed in the same order as the public catalog.
export function orderProjects<T extends Pick<Project, 'slug' | 'id'>>(projects: T[], locale: ProjectLocale) {
  const ordered: (T | Project)[] = projects.filter(project => !caseStudies.has(project.slug));
  const contaHub = ordered.findIndex(project => project.slug === 'contahub');
  if (contaHub > 2) {
    const [project] = ordered.splice(contaHub, 1);
    ordered.splice(2, 0, project);
  }
  for (const study of [pearpetuals(locale), alternative(locale)]) {
    ordered.splice(study.order - 1, 0, study);
  }
  const veca = ordered.findIndex(project => project.slug === 'vidrios-veca');
  ordered.splice(veca < 0 ? ordered.length : veca + 1, 0, cateyes(locale));
  return ordered;
}

export function fetchProjects(locale: ProjectLocale) {
  return gql().request<{ projects: Project[] }>(PROJECTS_QUERY, { locale }).then(({ projects }) => orderProjects(projects, locale));
}

async function fetchProject(slug: string, locale: ProjectLocale) {
  const study = caseStudies.get(slug);
  if (study) return study(locale);
  const { project } = await gql().request<{ project: Project | null }>(PROJECT_QUERY, { slug, locale });
  // The backend also accepts MongoDB IDs. Publish URLs by slug only.
  return project?.visible && project.slug === slug ? project : null;
}

export const getProjectArticle = cache(async (slug: string, locale: ProjectLocale) => {
  const otherLocale: ProjectLocale = locale === 'es' ? 'en' : 'es';
  const [project, translation] = await Promise.all([
    fetchProject(slug, locale),
    fetchProject(slug, otherLocale),
  ]);
  const article = parseProjectArticle(project?.i18n.longDescription);
  if (!project || !article) return null;

  const hasTranslation = Boolean(parseProjectArticle(translation?.i18n.longDescription));
  return { project, article, locale, otherLocale: hasTranslation ? otherLocale : null };
});
