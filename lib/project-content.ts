import { cateyes } from './cateyes';
import { cache } from 'react';
import { gql, PROJECT_QUERY, PROJECTS_QUERY } from '@/lib/gql';
import { parseProjectArticle, type ProjectLocale } from '@/lib/project-article';
import type { Project } from '@/lib/types';

// Keep the live ID feed in the same order as the public catalog.
export function withCaseStudy<T extends Pick<Project, 'slug' | 'id'>>(projects: T[], locale: ProjectLocale) {
  const study = cateyes(locale);
  const others = projects.filter(project => project.slug !== study.slug);
  const index = study.order - 1;
  return [...others.slice(0, index), study, ...others.slice(index)];
}

export function fetchProjects(locale: ProjectLocale) {
  return gql().request<{ projects: Project[] }>(PROJECTS_QUERY, { locale }).then(({ projects }) => withCaseStudy(projects, locale));
}

async function fetchProject(slug: string, locale: ProjectLocale) {
  const study = cateyes(locale);
  if (slug === study.slug) return study;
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
