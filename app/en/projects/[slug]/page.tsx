import { ProjectArticlePage, projectArticleMetadata } from '@/components/projects/ProjectArticlePage';

export const dynamic = 'force-dynamic';

export function generateMetadata({ params }: { params: { slug: string } }) {
  return projectArticleMetadata(params.slug, 'en');
}

export default function EnglishProject({ params }: { params: { slug: string } }) {
  return <ProjectArticlePage slug={params.slug} locale="en" />;
}
