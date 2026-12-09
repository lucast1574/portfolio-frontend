import { gql, SITE_QUERY } from '@/lib/gql';
import { fetchProjects } from '@/lib/project-content';
import { t as tr } from '@/lib/locale';
import type { Project, SiteConfig } from '@/lib/types';
export async function fetchPortfolio(locale: 'es' | 'en'): Promise<{ projects: Project[]; site: SiteConfig }> {
  const fallback: SiteConfig = {
    profile: { name: 'Lucas Santillan', role: tr(locale, 'role'), bio: '' },
    social: { github: 'https://github.com/lucast1574' },
  };
  const [projects, site] = await Promise.all([
    fetchProjects(locale),
    gql().request<{ siteConfig: SiteConfig }>(SITE_QUERY, { locale }).then(({ siteConfig }) => siteConfig).catch(() => fallback),
  ]);
  return { projects, site };
}
