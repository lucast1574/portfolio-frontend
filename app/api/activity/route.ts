import { orderProjects } from '@/lib/project-content';
import { gql } from '@/lib/gql';
import { getPublicProfile } from '@/lib/github-profile';
import { unstable_cache } from 'next/cache';

const projectIds = unstable_cache(async (locale: 'es' | 'en') => {
  const data = await gql().request<{ projects: { id: string; slug: string }[] }>(
    'query Published($locale: String!) { projects(locale: $locale, includeHidden: false) { id slug } }',
    { locale }
  );
  return orderProjects(data.projects, locale).map(p => p.id);
}, ['published-projects'], { revalidate: 20 });

export async function GET(request: Request) {
  const locale = new URL(request.url).searchParams.get('lang') === 'en' ? 'en' : 'es';
  const [profile, ids] = await Promise.all([getPublicProfile(), projectIds(locale).catch(() => null)]);
  return Response.json({ profile, ids }, { headers: { 'Cache-Control': 'no-store' } });
}
