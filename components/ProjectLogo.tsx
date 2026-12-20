'use client';

import { useState } from 'react';
import type { ProjectLocale } from '@/lib/project-article';

type ProjectLogoProps = {
  slug: string;
  name: string;
  thumbnail?: string;
  locale: ProjectLocale;
};

export default function ProjectLogo({ slug, name, thumbnail, locale }: ProjectLogoProps) {
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const bundledLogo = slug === 'vidrios-veca' ? '/projects/vidrios-veca.svg' : '/projects/' + encodeURIComponent(slug) + '.png';
  const source = [thumbnail, bundledLogo].find((url) => url && !failedImages.includes(url));

  if (!source) {
    return <span className="project-fallback" aria-hidden="true">{name.slice(0, 2).toUpperCase()}</span>;
  }

  function markFailed() {
    if (source) setFailedImages((failed) => failed.includes(source) ? failed : [...failed, source]);
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={source}
      className="project-image"
      src={source}
      alt={locale === 'es' ? `Logo de ${name}` : `${name} logo`}
      loading="lazy"
      decoding="async"
      ref={(image) => {
        if (image?.complete && !image.naturalWidth) markFailed();
      }}
      onError={markFailed}
    />
  );
}
