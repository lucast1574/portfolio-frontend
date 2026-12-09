import { ProjectArticlePage, projectArticleMetadata } from '@/components/projects/ProjectArticlePage';

export const dynamic = 'force-dynamic';

export function generateMetadata({ params }: { params: { slug: string } }) {
  return projectArticleMetadata(params.slug, 'es');
}

export default function SpanishProject({ params }: { params: { slug: string } }) {
  return <ProjectArticlePage slug={params.slug} locale="es" />;
}
