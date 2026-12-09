import type { MetadataRoute } from 'next';
import { fetchProjects } from '@/lib/project-content';
import { parseProjectArticle, projectArticlePath, type ProjectLocale } from '@/lib/project-article';
import { ORIGIN } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const languages = { es: ORIGIN + '/', en: ORIGIN + '/en', 'x-default': ORIGIN + '/' };
  const entries: MetadataRoute.Sitemap = [languages.es, languages.en].map((url) => ({ url, alternates: { languages } }));
  const [spanish, english] = await Promise.all([fetchProjects('es'), fetchProjects('en')]);
  const articleUrls = new Map<string, Partial<Record<ProjectLocale, string>>>();

  for (const [locale, projects] of [['es', spanish], ['en', english]] as const) {
    for (const project of projects) {
      if (!parseProjectArticle(project.i18n.longDescription)) continue;
      articleUrls.set(project.slug, {
        ...articleUrls.get(project.slug),
        [locale]: ORIGIN + projectArticlePath(locale, project.slug),
      });
    }
  }

  for (const urls of articleUrls.values()) {
    const alternates = urls.es && urls.en ? { languages: { es: urls.es, en: urls.en, 'x-default': urls.es } } : undefined;
    for (const url of Object.values(urls)) entries.push({ url, alternates });
  }

  return entries;
}
