export type ProjectLocale = 'es' | 'en';

export function projectArticlePath(locale: ProjectLocale, slug: string) {
  return (locale === 'es' ? '/proyectos/' : '/en/projects/') + encodeURIComponent(slug);
}

export function parseProjectArticle(value?: string) {
  const [headline, summary, ...body] = (value ?? '').trim().split(/\r?\n[ \t]*\r?\n/).map((block) => block.trim());
  const title = headline.match(/^# ([^\r\n]+)$/)?.[1].trim();
  if (!title || !summary || summary.startsWith('#') || !body.some((block) => block && !block.startsWith('#'))) {
    return null;
  }
  return {
    title,
    summary,
    blocks: body.filter(Boolean).map((block) => ({
      heading: block.startsWith('## '),
      text: block.startsWith('## ') ? block.slice(3).trim() : block,
    })),
  };
}
