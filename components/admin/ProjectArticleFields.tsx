'use client';

import { ArrowUpRight } from 'lucide-react';
import { parseProjectArticle, projectArticlePath, type ProjectLocale } from '@/lib/project-article';

type ArticleField = {
  locale: ProjectLocale;
  value: string;
  onChange: (value: string) => void;
  published?: boolean;
};

export default function ProjectArticleFields({ fields, savedSlug, visible }: {
  fields: ArticleField[];
  savedSlug?: string;
  visible: boolean;
}) {
  return (
    <fieldset className="mb-5 min-w-0 rounded-xl border border-white/10 bg-white/5 p-4">
      <legend className="px-2 text-sm font-semibold text-slate-100">Artículo del proyecto</legend>
      <p className="mb-4 text-sm leading-relaxed text-slate-300" id="article-format">
        Escribe el título con «#», un resumen y los subtítulos con «##». Separa cada bloque con una línea en blanco.
        El resumen también se usa en buscadores. El artículo se publica al guardar si el proyecto está visible.
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        {fields.map(({ locale, value, onChange, published }) => {
          const ready = Boolean(parseProjectArticle(value));
          const label = locale === 'es' ? 'Español' : 'English';
          return (
            <div className="flex min-w-0 flex-col gap-2" key={locale}>
              <label htmlFor={`project-article-${locale}`} className="text-sm font-semibold text-slate-100">{label}</label>
              <textarea
                id={`project-article-${locale}`}
                aria-describedby={`article-format article-status-${locale}`}
                className="min-h-56 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-3 text-sm leading-relaxed text-slate-100 outline-none focus:bg-black/60"
                value={value}
                rows={12}
                placeholder={locale === 'es' ? '# Título\n\nResumen\n\n## Cómo funciona\n\nDesarrollo del artículo' : '# Title\n\nSummary\n\n## How it works\n\nArticle body'}
                onChange={(event) => onChange(event.target.value)}
              />
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span id={`article-status-${locale}`} className={ready ? 'text-emerald-300' : 'text-slate-400'}>
                  {ready && visible ? 'Listo para publicar al guardar' : 'Sin publicar en la web'}
                </span>
                {savedSlug && published && <a
                  href={projectArticlePath(locale, savedSlug)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 text-slate-200 hover:underline focus-visible:outline-none focus-visible:underline"
                  aria-label={`Ver artículo publicado en ${label}`}
                >Ver publicado <ArrowUpRight size={15} aria-hidden="true" /></a>}
              </div>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
