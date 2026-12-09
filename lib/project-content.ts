import { cache } from 'react';
import { gql, PROJECT_QUERY, PROJECTS_QUERY } from '@/lib/gql';
import { parseProjectArticle, type ProjectLocale } from '@/lib/project-article';
import type { Project } from '@/lib/types';

export function fetchProjects(locale: ProjectLocale) {
  return gql().request<{ projects: Project[] }>(PROJECTS_QUERY, { locale }).then(({ projects }) => projects);
}

async function fetchProject(slug: string, locale: ProjectLocale) {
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
